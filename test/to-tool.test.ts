import { expect, it } from 'vitest';
// @ts-expect-error plain JavaScript, so it runs without a build step
import { toTool } from '../scripts/to-tool.mjs';

const repo = (topics: string[], files: string[] = [], more = {}) => ({
  nameWithOwner: 'a/b', description: 'Does  a\nthing', stargazerCount: 5, pushedAt: '2026-12-01T00:00:00Z',
  licenseInfo: { key: 'mit' }, topics, files, ...more,
});

it('works out where a tool runs from its downloads and topics', () => {
  expect(toTool(repo(['cli', 'self-hosted'], ['app-setup.exe', 'app.dmg', 'app.AppImage', 'app.apk'])).runsOn)
    .toEqual(['Windows', 'Mac', 'Linux', 'Android', 'command line', 'your own server']);
  // "darwin" contains "win".
  expect(toTool(repo([], ['app-darwin-arm64.tar.gz'])).runsOn).toEqual(['Mac']);
});
it('tidies the description', () => expect(toTool(repo(['cli'])).about).toBe('Does a thing'));
it.each([
  ['nothing says where it runs', repo(['math'])],
  ['it is a list', repo(['cli', 'awesome-list'])],
  ['it is made to harm people', repo(['cli', 'keylogger'])],
  ['we decided not to list it', repo(['cli'], [], { nameWithOwner: 'MoonD4rk/HackBrowserData' })],
  ['there is no licence', repo(['cli'], [], { licenseInfo: null })],
  ['there is no description', repo(['cli'], [], { description: null })],
])('leaves a project out when %s', (_, project) => expect(toTool(project)).toBeNull());
