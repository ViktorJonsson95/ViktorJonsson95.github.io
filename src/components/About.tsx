import { siteConfig } from '../config'
import { useLanguage } from '../i18n/useLanguage'
import { TechStack } from './TechStack'

export function About() {
  const { language, t } = useLanguage()

  return (
    <section className="section" id="about">
      <h2 className="section__title">{t.about.title}</h2>
      <div className="about">
        <div className="about__text">
          {siteConfig.about.paragraphs[language].map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <a href="#cv" className="about__cv-link">
            {t.about.cvLink} <span aria-hidden="true">→</span>
          </a>
        </div>
        <TechStack />
      </div>
    </section>
  )
}
