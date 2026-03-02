import SectionWrapper from "./SectionWrapper"

export default function About() {
  return (
    <SectionWrapper>
      <section id="about" ... className="min-h-screen flex items-center justify-center text-center px-10">
        <div>
          <h2 className="text-3xl font-bold mb-4">About Me</h2>
          <p className="opacity-70 max-w-xl">
            Computer Engineering student passionate about AI-driven systems
            and real-world problem solving.
          </p>
        </div>
      </section>
    </SectionWrapper>
  )
}