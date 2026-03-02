import AIObject from "../three/AIObject"
import { useEffect, useRef } from "react"
import gsap from "gsap"

export default function Hero() {
  const title = useRef(null)
  const subtitle = useRef(null)

  useEffect(() => {
    gsap.fromTo(
      title.current,
      { y: 80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1 }
    )

    gsap.fromTo(
      subtitle.current,
      { y: 80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, delay: 0.3 }
    )
  }, [])

  return (
    <section id="hero" className="min-h-screen flex items-center justify-between px-10">

      <div>
        <h1 ref={title} className="text-5xl font-bold">
          AI & Intelligent Web Solutions
        </h1>

        <p ref={subtitle} className="opacity-70 mt-4 max-w-md">
          Building smart systems that improve learning and automation.
        </p>
      </div>

      <div className="w-1/2">
        <AIObject />
      </div>

    </section>
  )
}