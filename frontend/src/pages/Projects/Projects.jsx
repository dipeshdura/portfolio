import { projects } from "../../portfolio";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <>
      <header className="page-header">
        <h1>Projects</h1>
        <p className="lede">Selected development work and the technologies behind it.</p>
      </header>
      <div className="project-list">
        {projects.map((project) => <ProjectCard key={project.name} project={project} priority={project.flagship} />)}
      </div>
    </>
  );
}
