import SectionWrapper from "./SectionWrapper"
export default function Services() {
  return (
    <section id="services" ... className="min-h-screen flex flex-col items-center justify-center text-center px-10">
      <h2 className="text-3xl font-bold mb-8">Services</h2>

      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-[#111a2f] p-6 rounded-xl">AI Tools</div>
        <div className="bg-[#111a2f] p-6 rounded-xl">Web Systems</div>
        <div className="bg-[#111a2f] p-6 rounded-xl">Automation</div>
        <div className="bg-[#111a2f] p-6 rounded-xl">UI Intelligence</div>
      </div>
    </section>
  )
}