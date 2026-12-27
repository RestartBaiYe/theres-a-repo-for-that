import { describe, expect, it } from 'vitest';
import collected from '../data/github.json';
import { keyWords, makeFinder, stem } from '../src/search';
import { joinTools, written, type Collected, type Tool } from '../src/tools';

const all = joinTools(collected as Collected[]);
const find = makeFinder(all);

describe('every write-up can be found', () => {
  const lines = [...written].flatMap(([id, tool]) => tool.solves.map((text) => [text, id] as const));
  it.each(lines)('"%s" shows %s in the first 5', (text, id) => {
    expect(find(text, 5).filter(({ fits }) => fits).map(({ tool }) => tool.id)).toContain(id);
  });
});

it('lists no project twice', () => {
  const repos = all.flatMap((tool) => tool.repo?.toLowerCase() ?? []);
  expect(new Set(repos).size).toBe(repos.length);
});

it('treats forms of a word as the same word', () => {
  for (const [a, b] of [['photos', 'photo'], ['splitting', 'split'], ['copies', 'copy'], ['recorder', 'recording'], ['notes', 'note']]) {
    expect(stem(a)).toBe(stem(b));
  }
  expect(stem('c++')).toBe('c++');
  expect(stem('news')).not.toBe('');
});

it('ignores filler words, but not when there is nothing else', () => {
  expect(keyWords('Is there a free app to split bills?')).toEqual([stem('split'), stem('bills')]);
  expect(keyWords('what is it')).not.toEqual([]);
  expect(keyWords('?!')).toEqual([]);
});

it('reads a phrase as one thing', () => expect(keyWords('optical character recognition')).toEqual(['ocr']));

it('says so when nothing fits', () => {
  const tool = (key: string, about: string): Tool => ({ key, name: key, about, runsOn: ['Windows'], stars: 1 });
  const small = makeFinder([tool('a', 'edits photos'), tool('b', 'plays chess')]);
  expect(small('water my garden plants')).toEqual([]);
  expect(small('chess lessons for goldfish')[0].fits).toBe(false);
  expect(small('play chess')[0]).toMatchObject({ fits: true, tool: { key: 'b' } });
});
