import {
  education,
  experience,
  personalProjects,
  skillGroups,
} from "../../portfolio";
import "./about.scss";

export default function About() {
  return (
    <>
      <header className="page-header">
        <h1>About me</h1>
        <p className="lede">
          I'm Dipesh Dura, a full-stack developer who enjoys building web
          applications from the interface to the database.
        </p>
      </header>
      <section className="about-intro" aria-labelledby="journey-title">
        <h2 id="journey-title">My background</h2>
        <p>
          My background in Computer Systems Engineering has shaped my approach
          to building reliable, scalable, and user-focused digital solutions. I
          have hands-on experience in full-stack web development, mobile
          application development, backend architecture, and database
          management. I am particularly interested in software engineering,
          artificial intelligence, and cloud technologies. I enjoy transforming
          ideas into functional products, solving complex technical challenges,
          and continuously improving my skills while contributing to innovative
          and meaningful projects.
        </p>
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
                <p>
                  {organization} · {dates}
                </p>
                {description && <p>{description}</p>}
              </li>
            ))}
          </ul>
        </section>
      ))}
      <section className="skills" aria-labelledby="skills-title">
        <h2 id="skills-title">Technical skills</h2>
        <div className="skill-grid">
          {skillGroups.map(({ name, skills }) => (
            <article className="panel skill-card" key={name}>
              <h3>{name}</h3>
              <ul className="tags skill-tags">
                {skills.map(([label, icon]) => {
                  const Icon = icon;
                  return (
                    <li key={label}>
                      <Icon aria-hidden="true" />
                      {label}
                    </li>
                  );
                })}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
