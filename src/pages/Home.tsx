import { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { ToolRow } from '../ToolRow';
import { askFor, searchFor } from '../links';
import { useFinder } from '../useFinder';

const EXAMPLES = [
  'send files from my phone to my laptop',
  'find duplicate photos',
  'split bills with friends',
  'make a video file smaller',
  'edit a PDF for free',
  'see what is filling up my disk',
  'turn speech into text offline',
  'remember what I study',
];
const SHOWN = 10;

export function Home() {
  const [question, setQuestion] = useState('');
  const [limit, setLimit] = useState(SHOWN);
  const { find, state, count } = useFinder();

  // The address is only known in the browser, not when the page is built.
  useEffect(() => setQuestion(new URLSearchParams(location.search).get('q') ?? ''), []);

  function ask(text: string) {
    setQuestion(text);
    setLimit(SHOWN);
    history.replaceState(null, '', text.trim() ? searchFor(text) : location.pathname);
  }

  const asked = useDeferredValue(question).trim();
  const found = useMemo(() => (asked ? find(asked, 50) : []), [asked, find]);
  const good = found.filter((result) => result.fits);
  const shown = (good.length ? good : found.slice(0, 5)).slice(0, limit);
  const waiting = state === 'loading' && !good.length;

  return (
    <>
      <section className="ask">
        <form role="search" onSubmit={(event) => { event.preventDefault(); (document.activeElement as HTMLElement)?.blur(); }}>
          <label htmlFor="q">I want to</label>
          <input
            id="q" type="search" autoFocus autoComplete="off" enterKeyHint="search" maxLength={200}
            placeholder="split bills with friends" value={question} onChange={(event) => ask(event.target.value)}
          />
        </form>
        <p className="answer" role="status">
          {!asked ? 'Say it in your own words. We find a free, open-source tool that does it.'
            : waiting ? 'Looking…'
            : good.length ? 'There’s a repo for that.'
            : 'There’s no repo for that. Yet.'}
        </p>
      </section>

      {!asked ? (
        <section className="wide">
          <h2>People often want to</h2>
          <ul className="examples">
            {EXAMPLES.map((text) => (
              <li key={text}>
                <a href={searchFor(text)} onClick={(event) => { event.preventDefault(); ask(text); }}>{text}</a>
              </li>
            ))}
          </ul>
          {state === 'ready' && <p className="quiet">Searching {count.toLocaleString('en')} tools.</p>}
        </section>
      ) : !waiting && (
        <section className="wide">
          {!good.length && (
            <p className="lead">
              {found.length ? 'These come closest. If none of them helps, ask for one and someone may build it.'
                : 'Try fewer or different words, or ask for it and someone may build it.'}
            </p>
          )}
          <ol className="results">{shown.map(({ tool }) => <ToolRow key={tool.key} tool={tool} />)}</ol>
          {good.length > shown.length && <button onClick={() => setLimit(limit + SHOWN)}>Show more</button>}
          <p className="missing">
            Not what you need? <a href={askFor(asked)}>Ask for this tool</a>
          </p>
        </section>
      )}
      {state === 'failed' && (
        <p className="wide quiet" role="alert">
          The big list from GitHub did not load, so you only see a few tools. Check your connection and reload the page.
        </p>
      )}
    </>
  );
}
