import Image from "next/image";
import { portfolio } from "../config/portfolio";

export default function PortfolioPage() {
  return (
    <div className="shell">
      <header><a className="wordmark" href="#top"><span aria-hidden="true">◈</span> {portfolio.name}</a><a href={portfolio.github}>GitHub ↗</a></header>
      <main id="top">
        <section className="intro" aria-labelledby="intro-heading">
          <p className="eyebrow">AI agent engineering</p>
          <h1 id="intro-heading">{portfolio.headline}</h1>
          <p>{portfolio.introduction}</p>
          {project.liveUrl && <a className="button primary" href="#projects">Explore projects ↓</a>
        </section>
        <section id="projects" aria-labelledby="projects-heading">
          <h2 id="projects-heading">Selected projects</h2>
          <div className="projects">
            {portfolio.projects.map((project, index) => (
              <article key={project.sourceUrl} className={index === 0 ? "featured" : ""}>
                {project.image && (
                  <Image {...project.image} sizes="(max-width: 1100px) 100vw, 1000px" />
                )}
                <div className="project-body">
                  <p className="eyebrow">{project.notes}</p>
                  <h3>{project.name}</h3>
                  <p>{project.summary}</p>
                  <div className="actions">
                    {project.liveUrl && <a className="button primary" aria-label={`Try demo for ${project.name}`} href={project.liveUrl}>Try demo ↗</a>}
                    <a className="button" aria-label={`View source for ${project.name}`} href={project.sourceUrl}>View source ↗</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <footer><span>{portfolio.name}</span><a href={portfolio.source}>Portfolio source ↗</a></footer>
    </div>
  );
}
