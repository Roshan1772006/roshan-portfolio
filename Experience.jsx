import SectionWrapper from "./SectionWrapper"
export default function Experience() {
  return (
    <section id="experience" ... className="min-h-screen flex flex-col items-center justify-center text-center px-10">
      <h2 className="text-3xl font-bold mb-8">What I Solve</h2>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-[#111a2f] p-6 rounded-xl">
          Smart Learning Systems
        </div>

        <div className="bg-[#111a2f] p-6 rounded-xl">
          User Engagement Models
        </div>

        <div className="bg-[#111a2f] p-6 rounded-xl">
          AI-driven Automation
        </div>
      </div>
    </section>
  )
}