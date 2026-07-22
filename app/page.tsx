import portfolio from "./data/portfolio.json";

export default function Home() {
  return (
    <main className="site-shell">
      <SiteHeader />
      <section className="hero" aria-labelledby="home-title">
        <div className="hero-name">
          <p className="eyebrow">Portfolio</p>
          <h1 id="home-title">{portfolio.person.name}</h1>
        </div>
        <div className="hero-meta" aria-label="Profile summary">
          {portfolio.person.roles.map((role) => (
            <span key={role}>{role}</span>
          ))}
          <span>{portfolio.person.location}</span>
        </div>
      </section>

      <section className="intro-section" aria-label="Introduction">
        <p>{portfolio.home.intro}</p>
      </section>

      <section className="work-section" aria-labelledby="work-title">
        <div className="section-heading">
          <span>{portfolio.projects.length.toString().padStart(2, "0")}</span>
          <h2 id="work-title">{portfolio.home.gridLabel}</h2>
        </div>
        <div className="project-grid">
          {portfolio.projects.map((project) => (
            <article
              className={`project-card project-card--${project.size} project-card--${project.align}`}
              key={project.slug}
            >
              <div className="project-media">
                <ProjectMedia project={project} />
              </div>
              <div className="project-content">
                <div className="project-kicker">
                  <span>{project.number}</span>
                  <span>{project.status}</span>
                </div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <ul className="tag-list" aria-label={`${project.name} stack`}>
                  {project.techStack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
                <div className="project-links" aria-label={`${project.name} links`}>
                  {project.liveLink ? (
                    <a href={project.liveLink} target="_blank" rel="noreferrer">
                      Live <span aria-hidden="true">↗</span>
                    </a>
                  ) : null}
                  {project.repoLinks.map((repo) => (
                    <a href={repo.href} key={repo.href} target="_blank" rel="noreferrer">
                      {repo.label} <span aria-hidden="true">↗</span>
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ContactFooter />
    </main>
  );
}

type Project = (typeof portfolio.projects)[number];

function SiteHeader() {
  return (
    <header className="site-header">
      <a className="brand-link" href="/" aria-label="Gaby Zifferman home">
        {portfolio.person.shortName}
      </a>
      <nav aria-label="Primary navigation">
        {portfolio.navigation.map((item) => (
          <a href={item.href} key={item.href}>
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}

function ProjectMedia({ project }: { project: Project }) {
  if (project.media.type === "video" && project.media.src) {
    return (
      <video
        aria-label={project.media.alt}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
      >
        <source src={project.media.src} />
        {project.media.alt}
      </video>
    );
  }

  if (project.media.type === "image" && project.media.src) {
    return <img src={project.media.src} alt={project.media.alt} />;
  }

  return (
    <div className="media-placeholder" role="img" aria-label={project.media.alt}>
      <span>{project.number}</span>
      <strong>{project.name}</strong>
    </div>
  );
}

function ContactFooter() {
  return (
    <footer className="contact-footer" aria-label="Contact">
      <strong className="footer-mark">{portfolio.person.shortName}</strong>
      <p>{portfolio.contact.note}</p>
      <span>{portfolio.person.availability}</span>
    </footer>
  );
}
