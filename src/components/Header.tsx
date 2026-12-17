import { siteConfig } from '../config'
import type { Page } from '../hooks/usePage'
import { useTheme } from '../hooks/useTheme'
import { useLanguage } from '../i18n/useLanguage'

interface HeaderProps {
  page: Page
}

export function Header({ page }: HeaderProps) {
  const { language, setLanguage, t } = useLanguage()
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="header">
      <a href="#top" className="header__logo">
        {siteConfig.name.split(' ')[0]}
        <span className="header__logo-dot">.</span>
      </a>

      {/* Links, not ARIA tabs: each one switches the whole page */}
      <nav className="header__tabs" aria-label={t.nav.label}>
        <a
          href="#top"
          className="header__tab"
          aria-current={page === 'portfolio' ? 'page' : undefined}
        >
          {t.nav.portfolio}
        </a>
        <a href="#cv" className="header__tab" aria-current={page === 'cv' ? 'page' : undefined}>
          {t.nav.cv}
        </a>
      </nav>

      <div className="header__actions">
        <button
          type="button"
          className="icon-button"
          onClick={() => setLanguage(language === 'sv' ? 'en' : 'sv')}
          aria-label={t.header.switchLanguage}
          title={t.header.switchLanguage}
        >
          {language === 'sv' ? 'EN' : 'SV'}
        </button>
        <button
          type="button"
          className="icon-button"
          onClick={toggleTheme}
          aria-label={t.header.toggleTheme}
          title={t.header.toggleTheme}
        >
          {theme === 'dark' ? '☀' : '☾'}
        </button>
      </div>
    </header>
  )
}
