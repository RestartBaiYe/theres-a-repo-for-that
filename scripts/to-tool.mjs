import { readFileSync } from 'node:fs';

// Turns one project found by collect.mjs into one line of data/github.json, or null if people cannot simply use it.

const FILES = {
  Windows: /\.(exe|msi|msix|appx)$|(^|[-_.])win(dows|32|64)?([-_.]|$)/i,
  Mac: /\.(dmg|pkg)$|macos|darwin|(^|[-_.])(mac|osx)([-_.]|$)/i,
  Linux: /\.(appimage|deb|rpm|flatpak|snap)$|linux/i,
  Android: /\.apk$/i,
};
const TOPICS = {
  'browser extension': /^(chrome|firefox|browser|web|edge)-(extensions?|addon)$/,
  'command line': /^(cli|command-line|command-line-tool|terminal|tui)$/,
  'your own server': /^(self-?hosted|selfhosted|homelab)$/,
  'web browser': /^(webapp|web-app|pwa)$/,
};
// Lists, courses and building blocks for programmers are useful, but they are not tools you can open and use.
const NOT_A_TOOL = /^(awesome|awesome-list|list|tutorial|course|interview.*|cheatsheet|boilerplate|starter.*|template|ui-components|component-library|sdk|dataset|roadmap)$/;
// Tools mostly used against other people or to get paid things for free.
const NOT_LISTED = /^(malware|trojan|rat|keylogger|stealer|botnet|ddos|phishing|crack|cracked|keygen|cheat|cheats|game-hacking|hacktool|hacking-tools?|brute-?force.*|password-cracking|exploitation|post-exploitation|red-team|c2|osint-tools?|porn.*|nsfw|hentai|e-hentai|exhentai|adult)$/;
const NOT_LISTED_PROJECTS = new Set(
  readFileSync(new URL('../data/not-listed.txt', import.meta.url), 'utf8').toLowerCase().split(/\r?\n/).filter((line) => line && !line.startsWith('#')),
);

export const mayBeTool = ({ nameWithOwner, description, licenseInfo, topics }) =>
  Boolean(description && licenseInfo) && !NOT_LISTED_PROJECTS.has(nameWithOwner.toLowerCase()) && !topics.some((topic) => NOT_A_TOOL.test(topic) || NOT_LISTED.test(topic));

export function toTool(repo) {
  if (!mayBeTool(repo)) return null;
  const { topics, files = [] } = repo;

  const runsOn = [
    ...Object.keys(FILES).filter((system) => files.some((file) => FILES[system].test(file))),
    ...Object.keys(TOPICS).filter((place) => topics.some((topic) => TOPICS[place].test(topic))),
  ];
  if (!runsOn.length) return null;

  return {
    repo: repo.nameWithOwner,
    about: repo.description.replace(/\s+/g, ' ').trim().slice(0, 200),
    topics,
    runsOn,
    stars: repo.stargazerCount,
    updated: repo.pushedAt.slice(0, 7),
  };
}
