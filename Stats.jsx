import CountUp from "react-countup"

export default function Stats() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-10">

      <h2 className="text-3xl font-bold mb-8">Impact</h2>

      <div className="grid md:grid-cols-3 gap-10 text-4xl font-bold">

        <div>
          <CountUp end={12} duration={3} />+
          <p className="text-lg opacity-70">Projects Built</p>
        </div>

        <div>
          <CountUp end={5} duration={3} />+
          <p className="text-lg opacity-70">Systems Designed</p>
        </div>

        <div>
          <CountUp end={20} duration={3} />+
          <p className="text-lg opacity-70">Concept Ideas</p>
        </div>

      </div>

    </section>
  )
}