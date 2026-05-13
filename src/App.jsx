import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <footer className="py-8 text-center text-gray-600 text-sm border-t border-gray-800 bg-gray-950">
        &copy; {new Date().getFullYear()} Terrence Moran. Built with React + Tailwind.
      </footer>
    </div>
  )
}
