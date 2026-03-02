import { useEffect, useState } from "react"

export default function Background() {

  const [bg, setBg] = useState("#0b0f19")

  useEffect(() => {
    window.addEventListener("scroll", () => {

      const scroll = window.scrollY

      if(scroll < 500){
        setBg("#0b0f19")
      }
      else if(scroll < 1000){
        setBg("#101a33")
      }
      else if(scroll < 1500){
        
        setBg("#141f40")
      }
      else{
        setBg("#1a2550")
      }

    })
  }, [])

  return (
    <div
      style={{background: bg}}
      className="fixed top-0 left-0 w-full h-full -z-10 transition-all duration-700"
    />
  )
}