import { Suspense } from "react"
import { Canvas } from "@react-three/fiber"
import { OrbitControls, useGLTF } from "@react-three/drei"

const Manhattan = () => {
  const {scene} = useGLTF("/models/manhattan_optimized.glb")
  return <primitive object={scene}/>
}
const App = () => {
  return (
    <div style={{width: "100vw", height: "100vh"}}>
      <Canvas>
        <ambientLight intensity={1} />
        
        <Suspense fallback={null}>
          <Manhattan />
        </Suspense>
        <OrbitControls />
      </Canvas>
   </div>
  )
}

export default App
