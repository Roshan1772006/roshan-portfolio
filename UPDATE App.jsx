import Hero from "./components/Hero"
import About from "./components/About"
import Experience from "./components/Experience"
import Services from "./components/Services"
import Projects from "./components/Projects"
import Contact from "./components/Contact"

function App() {
  return (
    <div className="bg-[#0b0f19] text-white">
      <Hero />
      <About />
      <Experience />
      <Services />
      <Projects />
      <Contact />
    </div>
  )
}

export default App