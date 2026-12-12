"use client"

import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { Environment, ContactShadows, Float, Text } from "@react-three/drei"
import { AnimatePresence, motion } from "framer-motion"
import { ChevronLeft, ChevronRight, RotateCcw, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { Suspense, useEffect, useMemo, useRef, useState } from "react"
import * as THREE from "three"

const front = "/images/maillots/home-front.png"
const back = "/images/maillots/home-back.png"

function Rod() {
  return (
    <group position={[0, 2.15, -0.2]}>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.045, 0.045, 9, 24]} />
        <meshStandardMaterial color="#a4a7a7" metalness={0.94} roughness={0.2} />
      </mesh>
      {[-4.4, 4.4].map((x) => (
        <mesh key={x} position={[x, 0, 0]}>
          <sphereGeometry args={[0.09, 18, 18]} />
          <meshStandardMaterial color="#c0c1c1" metalness={0.95} roughness={0.2} />
        </mesh>
      ))}
    </group>
  )
}

function Hanger() {
  const metal = <meshStandardMaterial color="#c9c8c2" metalness={0.9} roughness={0.2} />
  return (
    <group position={[0, 1.69, 0]}>
      <mesh position={[0, 0.16, 0]} rotation={[0, 0, 0.0]}>
        <torusGeometry args={[0.105, 0.014, 8, 30, Math.PI * 1.6]} />
        {metal}
      </mesh>
      <mesh position={[0, -0.065, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.025, 0.025, 0.15, 12]} />
        {metal}
      </mesh>
      <mesh position={[-0.34, -0.17, 0]} rotation={[0, 0, -0.27]}>
        <boxGeometry args={[0.65, 0.105, 0.09]} />
        <meshStandardMaterial color="#a9743e" roughness={0.65} />
      </mesh>
      <mesh position={[0.34, -0.17, 0]} rotation={[0, 0, 0.27]}>
        <boxGeometry args={[0.65, 0.105, 0.09]} />
        <meshStandardMaterial color="#a9743e" roughness={0.65} />
      </mesh>
    </group>
  )
}

function Jersey({ selected, side }: { selected: boolean; side: "front" | "back" }) {
  const group = useRef<THREE.Group>(null)
  const frontTex = useMemo(() => new THREE.TextureLoader().load(front), [])
  const backTex = useMemo(() => new THREE.TextureLoader().load(back), [])
  useEffect(() => {
    for (const tex of [frontTex, backTex]) {
      tex.colorSpace = THREE.SRGBColorSpace
      tex.anisotropy = 8
      tex.needsUpdate = true
    }
    return () => { frontTex.dispose(); backTex.dispose() }
  }, [frontTex, backTex])
  useFrame((state, delta) => {
    if (!group.current) return
    const target = side === "front" ? 0 : Math.PI
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, target, 3.5, delta)
    group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.7) * 0.012
    group.current.position.y = Math.sin(state.clock.elapsedTime * 1.15) * 0.025
  })
  return (
    <group ref={group} scale={selected ? 1 : 0.8}>
      <Hanger />
      <mesh position={[0, 0.12, 0.08]}>
        <planeGeometry args={[2.05, 2.45]} />
        <meshStandardMaterial map={frontTex} transparent alphaTest={0.12} side={THREE.FrontSide} roughness={0.87} metalness={0} />
      </mesh>
      <mesh position={[0, 0.12, -0.08]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[2.05, 2.45]} />
        <meshStandardMaterial map={backTex} transparent alphaTest={0.12} side={THREE.FrontSide} roughness={0.87} metalness={0} />
      </mesh>
      <mesh position={[0, 0.12, 0]}>
        <boxGeometry args={[1.13, 2.22, 0.13]} />
        <meshStandardMaterial color="#e9a90a" roughness={0.94} />
      </mesh>
    </group>
  )
}

function Scene({ side, index }: { side: "front" | "back"; index: number }) {
  const { camera } = useThree()
  useFrame((_, delta) => {
    const x = index === 0 ? 0 : index === 1 ? -2.8 : 2.8
    camera.position.x = THREE.MathUtils.damp(camera.position.x, x, 2.8, delta)
    camera.lookAt(camera.position.x * 0.25, 0.25, 0)
  })
  return (
    <>
      <color attach="background" args={["#09090a"]} />
      <fog attach="fog" args={["#09090a", 8, 18]} />
      <ambientLight intensity={1.1} />
      <spotLight position={[-3, 5, 4]} angle={0.65} penumbra={0.8} intensity={75} color="#ffd37a" />
      <spotLight position={[4, 3, -3]} angle={0.6} penumbra={0.8} intensity={60} color="#f7b12b" />
      <pointLight position={[0, -1, 4]} intensity={9} color="#fff0c4" />
      <Rod />
      <group position={[0, -0.05, 0]}><Jersey selected side={side} /></group>
      <mesh position={[0, -2.1, -1.3]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#101012" roughness={0.9} />
      </mesh>
      <ContactShadows position={[0, -2.08, 0]} opacity={0.45} scale={8} blur={2.5} far={5} />
    </>
  )
}

export default function Showroom() {
  const [side, setSide] = useState<"front" | "back">("front")
  const [index, setIndex] = useState(0)
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#09090a] text-white">
      <div className="absolute inset-0 z-0">
        {ready && (
          <Canvas camera={{ position: [0, 0.35, 5.2], fov: 39 }} dpr={[1, 1.75]} gl={{ antialias: true, alpha: false }}>
            <Suspense fallback={null}><Scene side={side} index={index} /></Suspense>
          </Canvas>
        )}
      </div>
      <div className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(90deg,rgba(0,0,0,0.45),transparent_42%,rgba(0,0,0,0.28))]" />
      <header className="pointer-events-none relative z-20 mx-auto flex max-w-[1600px] items-center justify-between px-6 pt-28 md:px-12">
        <Link href="/" className="pointer-events-auto flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/70 transition hover:text-white"><ArrowLeft size={15}/> Retour</Link>
        <span className="text-xs font-semibold tracking-[0.25em] text-[#e8b43c]">PUNJAB FC · PARIS</span>
        <span className="hidden text-[10px] tracking-[0.18em] text-white/50 md:block">2026 / 2027</span>
      </header>
      <section className="pointer-events-none relative z-20 mx-auto flex min-h-[calc(100vh-130px)] max-w-[1600px] flex-col justify-between px-6 pb-12 pt-12 md:px-12">
        <div className="max-w-lg">
          <p className="text-[11px] font-bold uppercase tracking-[0.32em] text-[#e8b43c]">The kit collection</p>
          <h1 className="mt-3 text-5xl font-black uppercase leading-[0.9] tracking-[-0.06em] md:text-7xl">Our<br/>Colours.</h1>
          <p className="mt-5 max-w-[280px] text-sm leading-6 text-white/60">Le maillot domicile. Notre identité, notre histoire, notre fierté.</p>
        </div>
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#e8b43c]">01 — Home kit</p>
            <h2 className="mt-2 text-3xl font-black uppercase tracking-[-0.035em] md:text-5xl">Punjab FC <span className="text-white/40">#11</span></h2>
            <p className="mt-2 text-xs uppercase tracking-[0.18em] text-white/55">ARCELEC · Édition 2026/27</p>
          </div>
          <div className="pointer-events-auto flex items-center gap-3">
            <button type="button" onClick={() => setSide((s) => s === "front" ? "back" : "front")} className="flex h-12 items-center gap-2 rounded-full border border-white/30 bg-black/50 px-5 text-xs font-bold uppercase tracking-widest backdrop-blur-lg transition hover:border-[#e8b43c]"><RotateCcw size={16}/> {side === "front" ? "Voir le dos" : "Voir la face"}</button>
          </div>
        </div>
      </section>
      <div className="pointer-events-none absolute bottom-[140px] left-1/2 z-20 -translate-x-1/2 text-[10px] uppercase tracking-[0.2em] text-white/35">Maquette 3D · Visuels officiels</div>
    </main>
  )
}
