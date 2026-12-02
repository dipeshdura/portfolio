import { education, experience, personalProjects, skillGroups } from "../../portfolio";
import "./about.scss";

export default function About() {
  return (
    <>
      <header className="page-header">
        <h1>About me</h1>
        <p className="lede">I'm Dipesh Dura, a full-stack developer who enjoys building web applications from the interface to the database.</p>
      </header>
      <section className="about-intro" aria-labelledby="journey-title">
        <h2 id="journey-title">My background</h2>
        <p>I started with HTML, CSS, and JavaScript because I wanted to understand how websites work. That curiosity led me to build applications with React on the frontend and Node.js, Express, and MongoDB on the backend. I'm interested in junior full-stack roles and opportunities to collaborate on practical projects.</p>
      </section>
      {[
        { title: "Education", entries: education },
        { title: "Work experience", entries: experience },
        { title: "Personal projects", entries: personalProjects },
      ].map(({ title, entries }) => (
        <section className="about-intro" key={title}>
          <h2>{title}</h2>
          <ul className="timeline">
            {entries.map(({ name, organization, dates, description }) => (
              <li key={name + organization}>
                <h3>{name}</h3>
                <p>{organization} · {dates}</p>
                {description && <p>{description}</p>}
              </li>
            ))}
          </ul>
        </section>
      ))}
      <section className="about-intro" aria-labelledby="languages-title">
        <h2 id="languages-title">Language proficiency</h2>
        <div>
          <h3>English</h3>
          <p>IELTS 5.5 · Test taken <time dateTime="2026-01-03">2026.01.03</time></p>
        </div>
      </section>
      <section className="skills" aria-labelledby="skills-title">
        <h2 id="skills-title">Technical skills</h2>
        <div className="skill-grid">
          {skillGroups.map(({ name, skills }) => (
            <article className="panel skill-card" key={name}>
              <h3>{name}</h3>
              <ul className="tags">{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
