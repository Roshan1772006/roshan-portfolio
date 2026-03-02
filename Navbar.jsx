import { useState, useEffect } from "react"
import ThemeToggle from "./ThemeToggle"

export default function Navbar() {
  const [active, setActive] = useState("hero")
  const [showNav, setShowNav] = useState(true)
  const [lastScroll, setLastScroll] = useState(0)

  useEffect(() => {
    const sections = document.querySelectorAll("section")

    window.addEventListener("scroll", () => {

      // Active section highlight
      let current = ""
      sections.forEach(section => {
        const sectionTop = section.offsetTop
        if (window.scrollY >= sectionTop - 200) {
          current = section.getAttribute("id")
        }
      })
      setActive(current)

      // Hide / show navbar
      if (window.scrollY > lastScroll) {
        setShowNav(false)
      } else {
        setShowNav(true)
      }

      setLastScroll(window.scrollY)
    })
  }, [lastScroll])

  return (
    <nav className={`fixed top-0 left-0 w-full bg-[#0b0f19]/70 backdrop-blur-md z-50 flex justify-center gap-6 py-4 transition-transform duration-500 ${showNav ? "translate-y-0" : "-translate-y-full"}`}>
        <ThemeToggle />
      {["hero","about","experience","services","projects","contact"].map(sec => (
        <a
          key={sec}
          href={`#${sec}`}
          className={`capitalize ${active===sec ? "text-blue-400" : "text-white"}`}
        >
          {sec}
        </a>
      ))}

    </nav>
  )
}