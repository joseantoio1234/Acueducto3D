import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment } from '@react-three/drei'
import { Model } from './components/Modelo1'
import { Suspense } from 'react';
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

function App() {
  return (
    <div className='h-dvh w-full relative overflow-hidden'>

      <Navbar />
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none">
        <h1 className="text-4xl md:text-5xl font-bold text-white uppercase tracking-wider drop-shadow-lg">
          Modelo 3D
        </h1>

        <h3 className="text-lg md:text-xl font-medium text-cascada mt-1 drop-shadow-md opacity-90">
          Jose Antonio Gonzalez Mejias
        </h3>
      </div>

      <Canvas camera={{ position: [0, 5, 25], fov: 80 }}>
        <Suspense fallback={null}>
          <Environment
            files="/industrial_sunset_02_puresky_4k.exr"
            background
          />
          <Model />
        </Suspense>
        <OrbitControls
          enableZoom={true}
          makeDefault
          autoRotate
          autoRotateSpeed={-1.5}
          
        />
      </Canvas>
      <Footer />

    </div>
  )
}

export default App;