import { useEffect, useState } from 'react'

export type Page = 'portfolio' | 'cv'

// '#cv' shows the CV tab; any other hash (#top, #projects…) shows the portfolio
function pageFromHash(): Page {
  return window.location.hash === '#cv' ? 'cv' : 'portfolio'
}

export function usePage(): Page {
  const [page, setPage] = useState<Page>(pageFromHash)

  useEffect(() => {
    const onHashChange = () => {
      const next = pageFromHash()
      if (next === page) return

      setPage(next)
      // The browser tries to jump to #cv before React has rendered it,
      // so start the new tab at the top ourselves. 'instant' skips the
      // smooth scrolling set on <html> in index.css.
      window.scrollTo({ top: 0, behavior: 'instant' })
    }

    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [page])

  return page
}
