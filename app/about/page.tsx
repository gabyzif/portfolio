import portfolio from "../data/portfolio.json";

export default function AboutPage() {
  return (
    <main className="site-shell about-shell">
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

      <section className="about-hero" aria-labelledby="about-title">
        <p className="eyebrow">About</p>
        <h1 id="about-title">{portfolio.about.headline}</h1>
      </section>

      <section className="about-content" aria-label="About Gaby Zifferman">
        <div className="about-copy">
          {portfolio.about.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <aside className="about-details" aria-label="Working areas">
          <figure className="about-portrait">
            <img
              alt={portfolio.person.portrait.alt}
              decoding="async"
              loading="lazy"
              src={portfolio.person.portrait.src}
            />
          </figure>
          <span>{portfolio.person.location}</span>
          <ul>
            {portfolio.about.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        </aside>
      </section>

      <footer className="contact-footer" aria-label="Contact">
        <strong className="footer-mark">{portfolio.person.shortName}</strong>
        <p>{portfolio.contact.note}</p>
        <span>{portfolio.person.availability}</span>
      </footer>
    </main>
  );
}
