import { page } from '../links';
import { GROUPS, written } from '../tools';

const anchor = (group: string) => group.toLowerCase().replace(/[^a-z]+/g, '-');

export function Browse() {
  const tools = [...written].sort(([, a], [, b]) => a.name.localeCompare(b.name));
  return (
    <article className="wide">
      <h1>Browse by topic</h1>
      <p className="lead">Free tools with simple steps to get started. <a href={page()}>Search</a> covers thousands more.</p>
      <ul className="groups">{GROUPS.map((group) => <li key={group}><a href={`#${anchor(group)}`}>{group}</a></li>)}</ul>
      {GROUPS.map((group) => (
        <section key={group} id={anchor(group)}>
          <h2>{group}</h2>
          <ul className="plain">
            {tools.filter(([, tool]) => tool.group === group).map(([id, tool]) => (
              <li key={id}><a href={page(`tool/${id}/`)}>{tool.name}</a> {tool.about}</li>
            ))}
          </ul>
        </section>
      ))}
      <p className="missing">Know one that is missing? <a href={page('add/')}>Add a tool</a></p>
    </article>
  );
}
