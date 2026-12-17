import { About } from './components/About'
import { Contact } from './components/Contact'
import { CvPage } from './components/CvPage'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { ProjectList } from './components/ProjectList'
import { usePage } from './hooks/usePage'

export default function App() {
  const page = usePage()

  return (
    <>
      <Header page={page} />
      <main className="container">
        {page === 'cv' ? (
          <CvPage />
        ) : (
          <>
            <Hero />
            <About />
            <ProjectList />
          </>
        )}
        {/* Contact is shown on both tabs */}
        <Contact />
      </main>
      <Footer />
    </>
  )
}
