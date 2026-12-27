// Collects open-source tools from GitHub into data/github.json. Run: npm run collect
// Needs the GitHub CLI, signed in (gh auth login). Contributors do not need to run this.
// Takes 10 to 20 minutes, because GitHub allows 30 searches a minute. If it stops, run it again: it continues.
import { execFile } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { setTimeout as sleep } from 'node:timers/promises';
import { promisify } from 'node:util';
import { mayBeTool, toTool } from './to-tool.mjs';

const PAGES = 2; // 100 projects a page, most stars first
const MIN_STARS = 300; // smaller tools are welcome too, but a person has to add them
const run = promisify(execFile);
const at = (path) => new URL(`../${path}`, import.meta.url);
const saved = '.collect/'; // finished steps, so a second run continues
mkdirSync(at(saved), { recursive: true });

async function gh(args, triesLeft = 5) {
  try {
    return JSON.parse((await run('gh', ['api', ...args], { maxBuffer: 1e8, timeout: 60_000 })).stdout);
  } catch (error) {
    const why = String(error.stderr || error.message).trim();
    if (!triesLeft) throw new Error(why);
    // GitHub asks for at least a minute when we go too fast. A lost connection gets longer and longer pauses.
    await sleep(/rate limit/i.test(why) ? 65_000 : 3_000 * 2 ** (5 - triesLeft));
    return gh(args, triesLeft - 1);
  }
}

async function once(name, work) {
  const file = at(`${saved}${name}.json`);
  if (existsSync(file)) return JSON.parse(readFileSync(file, 'utf8'));
  const result = await work();
  writeFileSync(file, JSON.stringify(result));
  return result;
}

const topics = readFileSync(at('data/topics.txt'), 'utf8')
  .split(/\r?\n/).map((line) => line.trim()).filter((line) => line && !line.startsWith('#'));
const since = new Date(Date.now() - 2 * 365 * 864e5).toISOString().slice(0, 10);

const repos = new Map();
for (const [i, topic] of topics.entries()) {
  const found = await once(`topic-${topic}`, async () => {
    const list = [];
    for (let page = 1; page <= PAGES; page++) {
      const started = Date.now();
      const { items } = await gh(['-X', 'GET', 'search/repositories', '-f', `q=topic:${topic} stars:>=${MIN_STARS} archived:false pushed:>=${since}`,
        '-f', 'sort=stars', '-f', 'per_page=100', '-f', `page=${page}`]);
      list.push(...items.map((r) => ({
        id: r.node_id, nameWithOwner: r.full_name, description: r.description, stargazerCount: r.stargazers_count,
        pushedAt: r.pushed_at, homepageUrl: r.homepage, licenseInfo: r.license, topics: r.topics,
      })));
      await sleep(Math.max(0, 2100 - (Date.now() - started)));
      if (items.length < 100) break;
    }
    return list;
  });
  for (const repo of found) if (repo.stargazerCount >= MIN_STARS && mayBeTool(repo)) repos.set(repo.id, repo);
  if (i % 10 === 9) console.log(`${i + 1} of ${topics.length} topics, ${repos.size} projects`);
}

// The names of the downloads tell us whether a project runs on Windows, a phone and so on.
const ids = [...repos.keys()].sort();
const parts = Array.from({ length: Math.ceil(ids.length / 50) }, (_, i) => ids.slice(i * 50, i * 50 + 50));
let done = 0;
async function lookUp() {
  for (let part; (part = parts.shift()); ) {
    const files = await once(`files-${part[0]}-${part.length}`, async () => {
      const { data } = await gh(['graphql', '-f', 'query=query($ids:[ID!]!){nodes(ids:$ids){... on Repository{id latestRelease{releaseAssets(first:30){nodes{name}}}}}}',
        ...part.flatMap((id) => ['-f', `ids[]=${id}`])]);
      return data.nodes.filter(Boolean).map((node) => [node.id, node.latestRelease?.releaseAssets.nodes.map((file) => file.name) ?? []]);
    });
    for (const [id, names] of files) repos.get(id).files = names;
    done += part.length;
    if (done % 1000 < 50) console.log(`Downloads of ${done} of ${ids.length} projects`);
  }
}
await Promise.all([lookUp(), lookUp()]);

const tools = [...repos.values()].map(toTool).filter(Boolean)
  .sort((a, b) => (a.repo.toLowerCase() < b.repo.toLowerCase() ? -1 : 1));
// One tool per line keeps changes readable in git.
writeFileSync(at('data/github.json'), `[\n${tools.map((tool) => JSON.stringify(tool)).join(',\n')}\n]\n`);
rmSync(at(saved), { recursive: true });
console.log(`Saved ${tools.length} tools out of ${repos.size} projects.`);
