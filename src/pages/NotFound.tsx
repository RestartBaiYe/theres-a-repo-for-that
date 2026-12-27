import { page } from '../links';

export const NotFound = () => (
  <article className="wide">
    <h1>This page does not exist</h1>
    <p>The tool may have moved. <a href={page()}>Search for what you want to do</a></p>
  </article>
);
