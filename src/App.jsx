import Hero from "./components/sections/Hero"
import About from "./components/sections/About"
import Skills from "./components/sections/Skills"
import Projects from "./components/sections/Projects"
import Timeline from "./components/sections/Timeline"
import Contact from "./components/sections/Contact"
import LevelNav from "./components/ui/LevelNav"

function App() {
  return (
    <main>
      <LevelNav />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Timeline />
      <Contact />
    </main>
  )
}

export default App
