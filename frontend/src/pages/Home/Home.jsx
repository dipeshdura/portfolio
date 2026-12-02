import { Link } from "react-router-dom";
import { IoArrowDown, IoArrowForward } from "react-icons/io5";
import cvUrl from "portfolio-cv";
import SocialLinks from "../../components/SocialLinks";
import HeroVisual from "./HeroVisual";
import { projects } from "../../portfolio";
import ProjectCard from "../Projects/ProjectCard";
import "./home.scss";

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">Full-Stack Developer</p>
          <h1 id="hero-title">Dipesh<br className="hero-break" /> Dura<span>.</span></h1>
          <p className="lede">I build responsive web applications with React, Node.js, and MongoDB, from the interface to the API.</p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/projects">View projects <IoArrowForward aria-hidden="true" /></Link>
            {cvUrl && <a className="button" href={cvUrl} download="Dipesh-Dura-CV.pdf">Download CV <IoArrowDown aria-hidden="true" /></a>}
            <Link className="button" to="/contact">Get in touch</Link>
          </div>
          <SocialLinks />
        </div>
        <HeroVisual />
      </section>
      <section className="home-work" aria-labelledby="featured-title">
        <div className="home-work-header">
          <h2 id="featured-title">Featured projects</h2>
          <Link className="text-link" to="/projects">All projects <IoArrowForward aria-hidden="true" /></Link>
        </div>
        <div className="project-list">
          {projects.filter((project) => project.featured).map((project) => (
            <ProjectCard key={project.name} project={project} heading="h3" />
          ))}
        </div>
      </section>
    </>
  );
}
