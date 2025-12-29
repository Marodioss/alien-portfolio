'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ScrollControls, Scroll, Stars, Sparkles, Float, Html, Plane, useScroll } from '@react-three/drei';
import { EffectComposer, Bloom, Noise, Vignette } from '@react-three/postprocessing';
import { useState, useRef, useEffect } from 'react';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';

// --- MY DATA EZ ---
const PLANETS = [
  {
    id: 'profile',
    title: "ORIGIN",
    subtitle: "MAROUANE KREKER",
    desc: "State Engineer & Full Stack Architect. Master in MIAGE. Based in Marrakech. Passionate about building immersive digital experiences.",
    color: "#2980b9", 
    accent: "#3498db",
    position: [-5, 0, -5], 
    scale: 1.2,
    type: 'ice'
  },
  {
    id: 'exp',
    title: "CAPGEMINI",
    subtitle: "MEAN STACK OPS",
    desc: "Optimized core banking modules (-30% latency). Delivered 5 major Agile features. Unit Testing > 60%.",
    color: "#c0392b", 
    accent: "#e74c3c",
    position: [5, 1, -25],
    scale: 1.6,
    type: 'lava'
  },
  {
    id: 'freelance',
    title: "FREELANCE",
    subtitle: "SANDALTI & SCRAPING",
    desc: "Architected E-Commerce platforms (React/Node). Engineered Python data pipelines for market analysis.",
    color: "#d35400", 
    accent: "#e67e22",
    position: [-5, -1, -45],
    scale: 1.8,
    type: 'gas'
  },
  {
    id: 'skills',
    title: "ARSENAL",
    subtitle: "CORE TECH",
    desc: "React, Next.js, Three.js, Node.js, MongoDB, PostgreSQL, Docker, Git, CI/CD.",
    color: "#27ae60", 
    accent: "#2ecc71",
    position: [5, 0, -65],
    scale: 1.5,
    type: 'tech'
  }
];

function Planet({ data, onInteract, isVisited }: any) {
  const meshRef = useRef<any>(null);
  const atmosphereRef = useRef<any>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    if (meshRef.current) meshRef.current.rotation.y += delta * 0.1;
    if (atmosphereRef.current) atmosphereRef.current.rotation.z -= delta * 0.05;
  });

  return (
    <group position={data.position} scale={data.scale}>
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
        <mesh ref={atmosphereRef} scale={1.2}>
            <sphereGeometry args={[1, 32, 32]} />
            <meshBasicMaterial 
                color={data.accent} 
                transparent 
                opacity={hovered ? 0.3 : 0.1} 
                side={THREE.BackSide} 
                blending={THREE.AdditiveBlending}
            />
        </mesh>

        <mesh 
          ref={meshRef}
          onClick={(e) => { e.stopPropagation(); onInteract(data); }}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
        >
          {data.type === 'ice' && <icosahedronGeometry args={[1, 2]} />}
          {data.type === 'lava' && <sphereGeometry args={[1, 64, 64]} />}
          {data.type === 'gas' && <dodecahedronGeometry args={[1, 0]} />}
          {data.type === 'tech' && <octahedronGeometry args={[1, 1]} />}

          <meshStandardMaterial 
            color={isVisited ? '#333' : data.color} 
            emissive={isVisited ? '#000' : data.accent}
            emissiveIntensity={0.2}
            roughness={0.6}
            metalness={0.4}
            wireframe={data.type === 'tech'}
          />
        </mesh>

  
        <mesh rotation-x={Math.PI / 2.2}>
          <ringGeometry args={[1.4, 1.45, 64]} />
          <meshBasicMaterial color={data.accent} opacity={0.4} transparent side={THREE.DoubleSide} />
        </mesh>


        {!isVisited && (
          <Html position={[0, 2, 0]} center distanceFactor={15} style={{ pointerEvents: 'none' }}>
            <div className={`text-center transition-all duration-300 ${hovered ? 'scale-110 opacity-100' : 'opacity-60'}`}>
              <div 
                className="text-[10px] font-bold font-mono px-3 py-1 border backdrop-blur-md whitespace-nowrap"
                style={{ 
                    color: hovered ? '#fff' : data.accent, 
                    borderColor: data.accent,
                    backgroundColor: hovered ? data.accent : 'rgba(0,0,0,0.8)'
                }}
              >
                {hovered ? ">> ENTER ATMOSPHERE <<" : data.title}
              </div>
            </div>
          </Html>
        )}
      </Float>
    </group>
  );
}

function DataChamber({ planetData, onOpenShard }: any) {
    const shardRef = useRef<any>(null);
    const [hovered, setHovered] = useState(false);
    
    const { camera } = useThree();
    useEffect(() => {
        camera.position.set(0, 0, 8);
        camera.lookAt(0, 0, 0);
    }, [camera]);

    useFrame((state, delta) => {
      if (shardRef.current) {
         shardRef.current.rotation.y += delta * 0.5; 
      }
    });
  
    return (
      <group>

        <color attach="background" args={[planetData.color]} />
        <fog attach="fog" args={[planetData.color, 5, 20]} />


        <ambientLight intensity={1} />
        <pointLight position={[0, 5, 5]} intensity={3} color="#fff" />
  
   
        <Plane args={[100, 100]} rotation-x={-Math.PI / 2} position={[0, -2.5, 0]}>
            <meshStandardMaterial 
                color="#000"
                emissive={planetData.color}
                emissiveIntensity={0.5}
                roughness={0} 
                metalness={1} 
                wireframe
            />
        </Plane>
        
      
        <Sparkles count={100} scale={[10, 10, 10]} size={4} speed={0.4} opacity={0.5} color={planetData.accent} />
  
     
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}> 
           <group position={[0, 0, 0]}> 
                <mesh 
                    ref={shardRef}
                    onClick={(e) => { e.stopPropagation(); onOpenShard(); }}
                    onPointerOver={() => setHovered(true)}
                    onPointerOut={() => setHovered(false)}
                    scale={hovered ? 1.1 : 1} 
                >
                    <octahedronGeometry args={[1.8, 0]} />
                    <meshStandardMaterial 
                        color="#fff"
                        emissive={planetData.accent}
                        emissiveIntensity={hovered ? 2 : 1}
                        transparent
                        opacity={0.95}
                        roughness={0}
                        metalness={0.9}
                    />
                </mesh>
                
                <Html position={[0, -3, 0]} center zIndexRange={[100, 0]}>
                    <div className="pointer-events-none animate-bounce">
                        <div 
                            className="px-6 py-3 border-2 font-bold text-sm tracking-[0.2em] bg-black text-white shadow-xl"
                            style={{ borderColor: planetData.accent, color: planetData.accent }}
                        >
                            CLICK TO DECRYPT
                        </div>
                    </div>
                </Html>
           </group>
        </Float>
      </group>
    );
  }


function FlightCamera({ active }: { active: boolean }) {
  const scroll = useScroll();
  const { camera } = useThree();

  useFrame((state, delta) => {
    if (active) {
        const targetZ = 5 - (scroll.offset * 85); 
        state.camera.position.z += (targetZ - state.camera.position.z) * 0.08; 
        state.camera.lookAt(0, 0, state.camera.position.z - 20);
    }
  });
  return null;
}

// --- MAIN SCENE ---
export default function AlienScene() {
  const [visited, setVisited] = useState<string[]>([]);
  const [currentPlanetData, setCurrentPlanetData] = useState<any>(null);
  const [mode, setMode] = useState<'space' | 'transition' | 'surface' | 'modal'>('space');

  // --- LOGIC ---
  const initiateLanding = (planetData: any) => {
    if (mode !== 'space') return;
    setCurrentPlanetData(planetData);
    setMode('transition');
    
    setTimeout(() => {
        setMode('surface');
    }, 1000);
  };

  const openDataModal = () => {
    setMode('modal');
    if (currentPlanetData && !visited.includes(currentPlanetData.id)) {
      setVisited(prev => [...prev, currentPlanetData.id]);
    }
  };

  const returnToSpace = () => {
    // 1. Close Modal
    setMode('transition'); 
    setCurrentPlanetData(null);

    // 2. Wait for fade, then go back to space
    setTimeout(() => {
        setMode('space');
    }, 1000);
  };

  const allCollected = visited.length === PLANETS.length;

  return (
    <div className="h-screen w-full absolute top-0 left-0 bg-black font-mono overflow-hidden">
      
  
      <AnimatePresence>
      {mode === 'space' && (
        <motion.div initial={{opacity: 0}} animate={{opacity: 1}} exit={{opacity: 0}} className="absolute top-0 left-0 w-full p-6 z-10 flex justify-between pointer-events-none">
            <div>
            <h1 className="text-white/90 text-xl font-bold tracking-widest">NEURAL ARCHIVE</h1>
            </div>
            <div className="text-right">
            <div className="text-xs text-gray-400 mb-1">DATA FRAGMENTS</div>
            <div className="flex gap-1 justify-end mb-1">
                {PLANETS.map(p => (
                <div key={p.id} className="w-2 h-2 border border-gray-600" style={{ backgroundColor: visited.includes(p.id) ? p.accent : 'transparent' }}></div>
                ))}
            </div>
            <div className="text-white/90 font-bold">{visited.length} / {PLANETS.length}</div>
            </div>
        </motion.div>
      )}
      </AnimatePresence>

      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>

        {mode === 'space' && (
            <>
                <color attach="background" args={['#050505']} />
                <fog attach="fog" args={['#050505', 10, 50]} /> 
                <ambientLight intensity={0.5} />
                <pointLight position={[0, 0, 5]} intensity={1} color="#fff" />
                <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />

                <ScrollControls pages={6} damping={0.2}>
                    <FlightCamera active={true} />
                    <Scroll>
                        {PLANETS.map((planet) => (
                        <Planet 
                            key={planet.id} 
                            data={planet} 
                            onInteract={initiateLanding} 
                            isVisited={visited.includes(planet.id)}
                        />
                        ))}
                    </Scroll>
                    
                    <Scroll html style={{ width: '100vw', height: '100vh', pointerEvents: 'none' }}>
                        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30 text-xs tracking-[0.4em] animate-pulse">
                            SCROLL TO EXPLORE
                        </div>
                    </Scroll>
                </ScrollControls>
            </>
        )}

 
        {(mode === 'surface' || mode === 'modal') && currentPlanetData && (
            <DataChamber planetData={currentPlanetData} onOpenShard={openDataModal} />
        )}

        <EffectComposer>
          <Bloom luminanceThreshold={0.1} luminanceSmoothing={0.9} height={300} intensity={1} />
          <Noise opacity={0.05} />
          <Vignette eskil={false} offset={0.1} darkness={1.1} />
        </EffectComposer>
      </Canvas>
      

      <AnimatePresence>
        {mode === 'transition' && (
             <motion.div 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                exit={{ opacity: 0 }} 
                transition={{ duration: 0.5 }} 
                className="absolute inset-0 z-50 pointer-events-none"
                style={{ backgroundColor: currentPlanetData ? currentPlanetData.accent : '#ffffff' }}
             />
        )}
      </AnimatePresence>

 
      <AnimatePresence>
        {mode === 'modal' && currentPlanetData && (
          <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }} 
              animate={{ scale: 1, opacity: 1, y: 0 }} 
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-black border p-8 max-w-lg w-full relative shadow-2xl"
              style={{ borderColor: currentPlanetData.accent, boxShadow: `0 0 50px ${currentPlanetData.accent}20` }}
            >
              <h2 className="text-3xl font-bold mb-1 tracking-widest uppercase" style={{ color: currentPlanetData.accent }}>{currentPlanetData.title}</h2>
              <h3 className="text-xs text-white/60 mb-8 uppercase tracking-[0.2em]">{currentPlanetData.subtitle}</h3>
              <p className="text-gray-300 leading-loose font-mono text-sm mb-8 border-l-2 pl-4" style={{ borderColor: currentPlanetData.accent }}>
                {currentPlanetData.desc}
              </p>
              <button 
                onClick={returnToSpace}
                className="w-full py-4 bg-white/5 hover:bg-white/10 transition-all uppercase tracking-widest font-bold text-xs text-white border border-white/10"
              >
                RETURN TO ORBIT
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    
      <AnimatePresence>
        {allCollected && mode === 'space' && (
          <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="absolute bottom-10 right-10 z-40">
               <a 
                 href="/CV_Marouane_Kreker_DevFullStack_2025_1.pdf" 
                 download
                 className="block px-8 py-4 bg-white text-black font-bold tracking-widest uppercase hover:bg-gray-200 transition-colors text-xs"
               >
                 DOWNLOAD ARCHIVE
               </a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}