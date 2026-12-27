import { useEffect, useState } from 'react';
import { addFile } from '../links';
import { GROUPS, PLACES, written, type Group, type Place } from '../tools';

const lines = (text: string) => text.split('\n').map((line) => line.trim()).filter(Boolean);
export const readRepo = (text: string) =>
  text.trim().match(/^(?:(?:https?:\/\/)?(?:www\.)?github\.com\/)?([\w-]+\/[\w.-]+?)(?:\.git)?(?:[/?#].*)?$/i)?.[1] ?? '';
export const makeId = (name: string) =>
  name.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export function AddTool() {
  const [link, setLink] = useState('');
  const [name, setName] = useState('');
  const [about, setAbout] = useState('');
  const [solves, setSolves] = useState('');
  const [group, setGroup] = useState<Group | ''>('');
  const [steps, setSteps] = useState('');
  const [runsOn, setRunsOn] = useState<Place[]>([]);

  useEffect(() => {
    const repo = readRepo(new URLSearchParams(location.search).get('repo') ?? '');
    if (!repo) return;
    setLink(`https://github.com/${repo}`);
    setName(repo.split('/')[1]);
  }, []);

  const repo = readRepo(link);
  const id = makeId(name);
  const known = [...written].find(([key, tool]) => key === id || tool.repo?.toLowerCase() === repo.toLowerCase() && repo);
  const problem =
    link && !repo ? 'The link must look like https://github.com/owner/name.'
    : known ? `${known[1].name} is already listed.`
    : name && !id ? 'The name needs at least one letter from A to Z or a number.'
    : '';
  const tool = { name: name.trim(), repo, about: about.trim(), group, solves: lines(solves), runsOn, steps: lines(steps) };
  const ready = !problem && repo && id && tool.about && group && tool.solves.length && runsOn.length && tool.steps.length;

  return (
    <article className="wide">
      <h1>Add a tool</h1>
      <p className="lead">Made something useful, or know a free tool more people should find? Tell us what it is good for. You do not need to write code.</p>
      <form className="fields" onSubmit={(event) => {
        event.preventDefault();
        if (ready) location.href = addFile(id, JSON.stringify(tool, null, 2) + '\n');
      }}>
        <label>Link on GitHub<input required value={link} onChange={(e) => setLink(e.target.value)} placeholder="https://github.com/owner/name" /></label>
        <label>Name<input required maxLength={60} value={name} onChange={(e) => setName(e.target.value)} /></label>
        {problem && <p className="watch" role="alert">{problem}</p>}
        <label>What it does, in one or two sentences<textarea required maxLength={200} rows={2} value={about} onChange={(e) => setAbout(e.target.value)} /></label>
        <label>
          What would someone type to find it?
          <small>One per line, in plain words. For example: split bills with friends</small>
          <textarea required rows={4} value={solves} onChange={(e) => setSolves(e.target.value)} />
        </label>
        <label>
          Topic
          <select required value={group} onChange={(e) => setGroup(e.target.value as Group)}>
            <option value="" disabled>Choose one</option>
            {GROUPS.map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
        <fieldset>
          <legend>Where does it run?</legend>
          {PLACES.map((place) => (
            <label key={place}>
              <input type="checkbox" checked={runsOn.includes(place)}
                onChange={(e) => setRunsOn(PLACES.filter((p) => (p === place ? e.target.checked : runsOn.includes(p))))} />
              {place}
            </label>
          ))}
        </fieldset>
        <label>
          How do you start using it?
          <small>One step per line. Three steps are usually enough.</small>
          <textarea required rows={4} value={steps} onChange={(e) => setSteps(e.target.value)} />
        </label>
        <button disabled={!ready}>Continue on GitHub</button>
        <p className="quiet">GitHub opens with your text filled in. Sign in there, choose “Propose new file”, then “Create pull request”.</p>
      </form>
    </article>
  );
}
