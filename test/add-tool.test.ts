import { expect, it } from 'vitest';
import { makeId, readRepo } from '../src/pages/AddTool';

it.each([
  ['https://github.com/localsend/localsend', 'localsend/localsend'],
  ['github.com/a/b.git', 'a/b'],
  ['a/b', 'a/b'],
  ['https://github.com/a/b.js/tree/main?tab=readme#top', 'a/b.js'],
  ['https://gitlab.com/a/b', ''],
  ['https://github.com/a', ''],
  ['javascript:alert(1)', ''],
])('reads %s', (link, repo) => expect(readRepo(link)).toBe(repo));

it('makes a file name from a tool name', () => {
  expect(makeId('  Umi-OCR 2.0! ')).toBe('umi-ocr-2-0');
  expect(makeId('你好')).toBe('');
});
