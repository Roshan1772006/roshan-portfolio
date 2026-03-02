import SectionWrapper from "./SectionWrapper"
export default function Projects() {
  return (
    <section id="projects" ... className="min-h-screen flex flex-col items-center justify-center text-center px-10">
      <h2 className="text-3xl font-bold mb-8">Projects</h2>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-[#111a2f] p-6 rounded-xl">
          Language Learning Platform
        </div>

        <div className="bg-[#111a2f] p-6 rounded-xl">
          Gamified Subscription Model
        </div>

        <div className="bg-[#111a2f] p-6 rounded-xl">
          Smart AI Interaction Concept
        </div>
      </div>
    </section>
  )
}