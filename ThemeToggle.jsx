import { useState, useEffect } from "react"

export default function ThemeToggle() {

  const [dark, setDark] = useState(true)

  useEffect(() => {
    if(dark){
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [dark])

  return (
    <button
      onClick={() => setDark(!dark)}
      className="px-4 py-2 bg-blue-500 rounded-lg"
    >
      {dark ? "Light Mode" : "Dark Mode"}
    </button>
  )
}