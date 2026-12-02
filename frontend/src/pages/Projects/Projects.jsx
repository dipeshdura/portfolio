import { IoArrowUpOutline, IoLogoGithub } from "react-icons/io5";
import { projects } from "../../portfolio";
import "./projects.scss";

export default function Projects() {
  return (
    <>
      <header className="page-header">
        <h1>Projects</h1>
        <p className="lede">Selected development work and the technologies behind it.</p>
      </header>
      <div className="project-list">
        {projects.map(({ name, description, technologies, source, demo }) => (
          <article className="panel project-card" key={name}>
            <h2>{name}</h2>
            <p>{description}</p>
            <ul className="tags">{technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
            <div className="project-links">
              {source && <a className="text-link" href={source} target="_blank" rel="noopener noreferrer"><IoLogoGithub aria-hidden="true" /> Source code</a>}
              {demo && <a className="text-link" href={demo} target="_blank" rel="noopener noreferrer">Live demo <IoArrowUpOutline aria-hidden="true" /></a>}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
