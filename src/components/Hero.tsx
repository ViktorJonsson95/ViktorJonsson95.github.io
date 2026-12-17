import { siteConfig } from '../config'
import { useLanguage } from '../i18n/useLanguage'
// Imported (not put in /public) so Vite adds a content hash and the right base path
import photoUrl from '../assets/viktor-jonsson.webp'

export function Hero() {
  const { t } = useLanguage()

  return (
    <section className="hero" id="top">
      <div className="hero__content">
        <p className="hero__badge">
          <span className="hero__badge-dot" aria-hidden="true" />
          {t.hero.availability}
        </p>

        <h1 className="hero__title">
          <span className="hero__greeting">{t.hero.greeting}</span>
          <span>{siteConfig.name}</span>
        </h1>

        <p className="hero__role">{t.hero.role}</p>
        <p className="hero__tagline">{t.hero.tagline}</p>

        <div className="hero__buttons">
          <a href="#projects" className="button button--secondary">
            {t.hero.viewProjects}
          </a>
          <a href="#contact" className="button button--cta">
            {t.hero.contactMe}
          </a>
        </div>
      </div>

      {/* width/height reserve space so the page does not jump while the photo loads */}
      <img
        className="hero__photo"
        src={photoUrl}
        alt={t.hero.photoAlt}
        width={800}
        height={1000}
        fetchPriority="high"
      />
    </section>
  )
}
