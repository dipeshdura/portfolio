import { Link } from "react-router-dom";
import { IoArrowDown, IoArrowForward } from "react-icons/io5";
import SocialLinks from "../../components/SocialLinks";
import HeroVisual from "./HeroVisual";
import { projects } from "../../portfolio";
import "./home.scss";

const cvFiles = import.meta.glob("../../assets/dipesh-dura-cv.pdf", {
  eager: true,
  query: "?url",
  import: "default",
});
const cvUrl = Object.values(cvFiles)[0];

export default function Home() {
  const featuredProject = projects[0];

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
        <div>
          <h2 id="featured-title">Featured project</h2>
          <p>{featuredProject.name} · {featuredProject.technologies.join(" / ")}</p>
        </div>
        <Link className="text-link" to="/projects">Project details <IoArrowForward aria-hidden="true" /></Link>
      </section>
    </>
  );
}
