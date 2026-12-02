import { IoArrowUpOutline, IoLogoGithub } from "react-icons/io5";
import "./projects.scss";

export default function ProjectCard({ project, heading = "h2" }) {
  const { name, description, technologies, source, demo, screenshot } = project;
  const Heading = heading;

  return (
    <article className="panel project-card">
      {screenshot && (
        <img className="project-screenshot" src={screenshot} alt={name + " project screenshot"} width="800" height="450" loading="lazy" />
      )}
      <div className="project-card-body">
        <Heading>{name}</Heading>
        <p>{description}</p>
        {technologies?.length > 0 && (
          <ul className="tags">{technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
        )}
        {(source || demo) && (
          <div className="project-links">
            {source && <a className="text-link" href={source} target="_blank" rel="noopener noreferrer" aria-label={"Source code for " + name}><IoLogoGithub aria-hidden="true" /> Source code</a>}
            {demo && <a className="text-link" href={demo} target="_blank" rel="noopener noreferrer" aria-label={"Live demo for " + name}>Live demo <IoArrowUpOutline aria-hidden="true" /></a>}
          </div>
        )}
      </div>
    </article>
  );
}
