import { IoArrowUpOutline, IoLogoGithub } from "react-icons/io5";
import "./projects.scss";

export default function ProjectCard({ project, heading = "h2", priority = false }) {
  const { name, category, description, technologies, source, demo, preview, status, flagship } = project;
  const Heading = heading;

  return (
    <article className={flagship ? "panel project-card project-card-flagship" : "panel project-card"}>
      <figure className="project-preview">
        <img
          className={preview.monochrome ? "monochrome" : undefined}
          src={preview.src}
          alt={preview.alt}
          width="800"
          height="450"
          loading={priority ? "eager" : "lazy"}
          decoding="async"
        />
        {preview.illustration && <figcaption>Project illustration</figcaption>}
      </figure>
      <div className="project-card-body">
        {category && <p className="project-category">{category}</p>}
        <Heading>{name}</Heading>
        {status && (
          <ul className="project-status" aria-label="Project status">
            {status.map((label) => <li key={label}>{label}</li>)}
          </ul>
        )}
        <p>{description}</p>
        <ul className="tags">{technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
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
