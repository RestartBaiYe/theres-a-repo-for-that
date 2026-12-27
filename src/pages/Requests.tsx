import { useEffect, useState } from 'react';
import { GITHUB, REPO, askFor } from '../links';

type Issue = { number: number; title: string; html_url: string; assignee: { login: string } | null; reactions: { '+1': number } };

export function Requests() {
  const [issues, setIssues] = useState<Issue[] | 'loading' | 'failed'>('loading');
  useEffect(() => {
    fetch(`https://api.github.com/repos/${REPO}/issues?labels=wanted&state=open&sort=reactions-%2B1&per_page=50`)
      .then((response) => (response.ok ? response.json() : Promise.reject(response.status)))
      .then(setIssues, () => setIssues('failed'));
  }, []);
  const all = <a href={`${GITHUB}/issues?q=is%3Aopen+label%3Awanted+sort%3Areactions-%2B1-desc`}>See them on GitHub</a>;

  return (
    <article className="wide">
      <h1>Tools people want</h1>
      <p className="lead">
        Nobody has found a good free tool for these yet. Know one? Say so. Can you build one? Take it, and it goes live here with your name on it.
      </p>
      <p><a className="button" href={askFor('')}>Ask for a tool</a></p>
      {issues === 'loading' ? <p role="status">Loading the list…</p>
        : issues === 'failed' ? <p role="alert">GitHub did not send the list. {all}</p>
        : !issues.length ? <p>Nothing is waiting right now.</p>
        : (
          <ol className="results">
            {issues.map((issue) => (
              <li key={issue.number}>
                <h3><a href={issue.html_url}>{issue.title}</a></h3>
                <p className="quiet">
                  {issue.reactions['+1'] === 1 ? '1 person wants this too. ' : issue.reactions['+1'] > 1 && `${issue.reactions['+1']} people want this too. `}
                  {issue.assignee ? `${issue.assignee.login} is building it.` : 'Nobody is building it yet.'}
                </p>
              </li>
            ))}
          </ol>
        )}
      {Array.isArray(issues) && issues.length > 0 && <p>Want one of these too? Open it and add a 👍. {all}</p>}
    </article>
  );
}
