import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls } from "@react-three/drei"
import { useRef } from "react"

function Cube() {
  const ref = useRef()

  useFrame(({ clock }) => {
    ref.current.rotation.y = clock.getElapsedTime() * 0.5
    ref.current.position.y = Math.sin(clock.getElapsedTime()) * 0.3
  })

  return (
    <mesh ref={ref}>
      <boxGeometry args={[2,2,2]} />
      <meshStandardMaterial color="#4fd1ff" />
    </mesh>
  )
}

export default function AIObject() {
  return (
    <Canvas style={{height:"300px"}}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[3,3,3]} />
      <Cube />
      <OrbitControls enableZoom={false}/>
    </Canvas>
  )
}