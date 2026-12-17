import { siteConfig } from '../config'
import { cvContent, type CvEntry } from '../data/cvContent'
import { useLanguage } from '../i18n/useLanguage'

interface EntryListProps {
  entries: CvEntry[]
}

// One timeline: a vertical line with a dot per entry
function EntryList({ entries }: EntryListProps) {
  return (
    <ol className="timeline">
      {entries.map((entry) => (
        <li key={entry.org} className="timeline__item">
          <span className="timeline__years">{entry.years}</span>
          <h4 className="timeline__org">{entry.org}</h4>
          <p className="timeline__role">{entry.role}</p>
          <p className="timeline__text">{entry.text}</p>
        </li>
      ))}
    </ol>
  )
}

export function CvPage() {
  const { language } = useLanguage()
  const cv = cvContent[language]

  return (
    <section className="section cv" id="cv">
      <header className="cv__header">
        <h1 className="cv__name">{siteConfig.name}</h1>
        <p className="hero__role">{cv.title}</p>
        <p className="cv__profile">{cv.profile}</p>
      </header>

      {/* Three grid areas, so skills can move above the timelines on small screens */}
      <div className="cv__grid">
        <div className="cv__main">
          <h2 className="cv__heading">{cv.workTitle}</h2>
          <EntryList entries={cv.work} />
          <h2 className="cv__heading">{cv.educationTitle}</h2>
          <EntryList entries={cv.education} />
        </div>

        <div className="cv__skills tech-stack">
          <h3 className="tech-stack__title">{cv.skillsTitle}</h3>
          <ul className="tag-list">
            {[...siteConfig.techStack, ...cv.otherSkills].map((skill) => (
              <li key={skill} className="tag">
                {skill}
              </li>
            ))}
          </ul>

          <h3 className="tech-stack__title cv__subheading">{cv.languagesTitle}</h3>
          <ul className="cv__plain-list">
            {cv.languages.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="cv__merits">
          <div className="tech-stack">
            <h3 className="tech-stack__title">{cv.meritsTitle}</h3>
            <EntryList entries={cv.merits} />
          </div>
          <p className="cv__references">{cv.references}</p>
        </div>
      </div>
    </section>
  )
}
