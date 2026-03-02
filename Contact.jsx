import SectionWrapper from "./SectionWrapper"
import MagneticButton from "./MagneticButton"
export default function Contact() {
  return (
    <section id="contact" ... className="min-h-screen flex flex-col items-center justify-center text-center px-10">
      <h2 className="text-3xl font-bold mb-4">Let's Collaborate</h2>

      <p className="opacity-70 mb-4">
        Open to building innovative AI & software solutions.
      </p>

      <div className="flex gap-4">
  <MagneticButton>LinkedIn</MagneticButton>
  <MagneticButton>GitHub</MagneticButton>
</div>
    </section>
  )
}