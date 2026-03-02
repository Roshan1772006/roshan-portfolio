import { useEffect, useState } from "react"

export default function Loader({ onFinish }) {

  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let interval = setInterval(() => {
      setProgress(p => {
        if(p >= 100){
          clearInterval(interval)
          setTimeout(onFinish, 500)
          return 100
        }
        return p + 1
      })
    }, 25)
  }, [])

  return (
    <div className="fixed top-0 left-0 w-full h-full bg-[#0b0f19] flex flex-col items-center justify-center z-50">

      <h1 className="text-blue-400 text-xl mb-6">
        INITIALIZING SYSTEM
      </h1>

      <div className="w-64 h-2 bg-gray-700 rounded overflow-hidden">
        <div
          className="h-full bg-blue-400 transition-all"
          style={{width: progress + "%"}}
        />
      </div>

      <p className="mt-3 text-blue-400">
        {progress}%
      </p>

    </div>
  )
}