import { GITHUB, page } from './links';
import { AddTool } from './pages/AddTool';
import { Browse } from './pages/Browse';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';
import { Requests } from './pages/Requests';
import { ToolPage } from './pages/ToolPage';
import { written } from './tools';

/** Picks the page for an address. Every page that exists is listed in prerender.tsx too. */
function Page({ path }: { path: string }) {
  const [first = '', id = ''] = path.slice(page().length).split('/');
  if (!first) return <Home />;
  if (first === 'tool' && written.has(id)) return <ToolPage id={id} />;
  if (first === 'browse') return <Browse />;
  if (first === 'add') return <AddTool />;
  if (first === 'requests') return <Requests />;
  return <NotFound />;
}

export function App({ path }: { path: string }) {
  return (
    <>
      <a className="skip" href="#main">Skip to the page</a>
      <header className="top">
        <a className="brand" href={page()}>There's a Repo for That</a>
        <nav aria-label="Site">
          <a href={page('browse/')}>Browse</a>
          <a href={page('requests/')}>Wanted tools</a>
          <a href={page('add/')}>Add a tool</a>
          <a href={GITHUB}>GitHub</a>
        </nav>
      </header>
      <main id="main"><Page path={path} /></main>
      <footer className="foot">
        <p>Free and open source, made by volunteers. Your searches stay in your browser.</p>
        <p><a href={GITHUB}>Star it or help out on GitHub</a></p>
      </footer>
    </>
  );
}
