// @ts-nocheck

import Image from "@/lib/next-shims/image"
import { useState, useEffect, useRef } from "react"
import Link from "@/lib/next-shims/link"
import { Navigation } from "@/apps/site/components/navigation"

export default function Page() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [needsPermission, setNeedsPermission] = useState(false)
  const [gyroActive, setGyroActive] = useState(false)
  const [shouldAnimate, setShouldAnimate] = useState(false)
  const [showOpenSeaPopup, setShowOpenSeaPopup] = useState(false)
  const frameRef = useRef<number>()
  const lastUpdateRef = useRef<number>(0)

  const requestOrientation = async () => {
    if (typeof (DeviceOrientationEvent as any).requestPermission === "function") {
      try {
        const permissionState = await (DeviceOrientationEvent as any).requestPermission()
        if (permissionState === "granted") {
          setNeedsPermission(false)
          setGyroActive(true)
          setShouldAnimate(true)
        }
      } catch (error) {
        console.error("Permission denied:", error)
      }
    } else {
      setNeedsPermission(false)
      setGyroActive(true)
      setShouldAnimate(true)
    }
  }

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX - window.innerWidth / 2) / window.innerWidth
      const y = (e.clientY - window.innerHeight / 2) / window.innerHeight
      setMousePosition({ x, y })
    }

    const handleOrientation = (e: DeviceOrientationEvent) => {
      const now = Date.now()
      if (now - lastUpdateRef.current < 16) {
        return
      }
      lastUpdateRef.current = now

      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current)
      }

      frameRef.current = requestAnimationFrame(() => {
        const isLandscape = window.innerWidth > window.innerHeight

        let x = 0
        if (isLandscape) {
          const beta = e.beta || 0
          x = Math.max(-1, Math.min(1, beta / 45))
        } else {
          const gamma = e.gamma || 0
          x = Math.max(-1, Math.min(1, gamma / 45))
        }
        const y = 0

        setMousePosition({ x, y })
      })
    }

    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)
    const isTablet = /iPad|Android/i.test(navigator.userAgent) && window.innerWidth >= 768
    const isTouchDevice = isMobile || isTablet || "ontouchstart" in window || navigator.maxTouchPoints > 0

    if (isTouchDevice) {
      if (typeof (DeviceOrientationEvent as any).requestPermission === "function") {
        setNeedsPermission(true)
      } else {
        setGyroActive(true)
        setShouldAnimate(true)
      }
    } else {
      window.addEventListener("mousemove", handleMouseMove)
      setShouldAnimate(true)
    }

    if (gyroActive) {
      window.addEventListener("deviceorientation", handleOrientation)
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("deviceorientation", handleOrientation)
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current)
      }
    }
  }, [gyroActive])

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-black">
      {needsPermission && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
          <button
            onClick={requestOrientation}
            className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-600 text-white text-xl font-bold rounded-xl hover:from-orange-600 hover:to-red-700 transition-all transform hover:scale-105 active:scale-95 shadow-2xl"
          >
            Enable Parallax Effect
          </button>
        </div>
      )}

      {showOpenSeaPopup && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm animate-fadeIn"
          onClick={() => setShowOpenSeaPopup(false)}
        >
          <div className="relative animate-popIn" onClick={(e) => e.stopPropagation()}>
            <a
              href="https://opensea.io/collection/memexcorp"
              target="_blank"
              rel="noopener noreferrer"
              className="block group"
            >
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 transition-transform hover:scale-05 active:scale-95">
                <Image
                  src="/images/memexcorp-opensea.png"
                  alt="MEMEXCORP OpenSea"
                  fill
                  className="object-contain drop-shadow-2xl"
                />
              </div>
              <div className="text-center mt-4">
                <span className="text-white text-2xl sm:text-3xl font-bold tracking-wider drop-shadow-lg group-hover:text-orange-400 transition-colors">
                  OPEN SEA
                </span>
              </div>
            </a>
            <button
              onClick={() => setShowOpenSeaPopup(false)}
              className="absolute -top-4 -right-4 w-10 h-10 bg-red-600 hover:bg-red-700 rounded-full text-white text-xl font-bold transition-all hover:scale-110 active:scale-95 shadow-lg"
            >
              ×
            </button>
          </div>
        </div>
      )}

      <Navigation />

      <div
        className={`absolute inset-0 ${shouldAnimate ? "zoom-layer-1" : ""}`}
        style={{
          transform: `translate3d(${mousePosition.x * 30}px, ${mousePosition.y * 30}px, 0)`,
          willChange: "transform",
          width: "130%",
          height: "130%",
          left: "-15%",
          top: "-15%",
        }}
      >
        <Image src="/images/mars-1.png" alt="Mars" fill className="object-cover" priority />
      </div>

      <div
        className={`absolute inset-0 z-10 ${shouldAnimate ? "zoom-layer-2" : ""}`}
        style={{
          transform: `translate3d(${mousePosition.x * 60}px, ${mousePosition.y * 60}px, 0)`,
          willChange: "transform",
          width: "130%",
          height: "130%",
          left: "-15%",
          top: "-15%",
        }}
      >
        <Image src="/images/mars-2.png" alt="Window" fill className="object-cover" />
      </div>

      <div
        className={`absolute inset-0 flex items-center justify-center z-20 px-4 ${shouldAnimate ? "zoom-layer-text" : ""}`}
        style={{
          transform: `translate3d(${mousePosition.x * 30}px, ${mousePosition.y * 90}px, 0)`,
          willChange: "transform",
        }}
      >
        <div className="relative">
          <div className="flex text-[40px] sm:text-[60px] md:text-[90px] lg:text-[120px] xl:text-[140px] font-bold text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.5)]">
            {"MEMEXCORP".split("").map((letter, index) => (
              <span
                key={index}
                className={`${shouldAnimate ? "letter-rotate" : ""}`}
                style={{
                  display: "inline-block",
                  transformStyle: "preserve-3d",
                }}
              >
                {letter}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div
        className="absolute cursor-pointer group transition-transform hover:scale-110 active:scale-95 z-30"
        style={{
          left: "50%",
          bottom: "5vh",
          transform: "translateX(-50%)",
          width: "clamp(120px, 20vw, 200px)",
          height: "clamp(150px, 25vw, 250px)",
        }}
        onClick={() => setShowOpenSeaPopup(true)}
      >
        <div className="relative w-full h-full">
          <Image
            src="/images/memexcorp-dog.png"
            alt="Click for OpenSea"
            fill
            className="object-contain drop-shadow-2xl animate-float"
          />
        </div>
      </div>

      <Link href="/site/about" className="absolute bottom-8 left-8 z-30 group">
        <div className="relative p-6 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/20 shadow-2xl transition-all hover:bg-white/10 hover:scale-95 active:scale-95 hover:border-orange-400/50">
          <div className="relative w-20 h-10 sm:w-24 sm:h-24 md:w-18 md:h-18 mx-auto">
            <Image src="/images/memexcorp-opensea.png" alt="About Us" fill className="object-contain drop-shadow-xl" />
          </div>
          <div className="text-center mt-3">
            <span className="text-white text-xs sm:text-sm md:text-base font-bold tracking-wider drop-shadow-lg group-hover:text-orange-400 transition-colors">
              ABOUT US
            </span>
          </div>
        </div>
      </Link>

      <style jsx>{`
        .zoom-layer-1 {
          animation: zoomOut1 8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
        .zoom-layer-2 {
          animation: zoomOut2 8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
        .zoom-layer-text {
          animation: zoomOutText 8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
        .letter-rotate {
          animation: rotateText 8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        @keyframes zoomOut1 {
          0% { scale: 1.3; }
          100% { scale: 1; }
        }
        @keyframes zoomOut2 {
          0% { scale: 2.5; filter: blur(20px); }
          50% { filter: blur(10px); }
          100% { scale: 1; filter: blur(0px); }
        }
        @keyframes zoomOutText {
          0% { scale: 3.5; opacity: 0; }
          40% { opacity: 0.3; }
          100% { scale: 1; opacity: 1; }
        }
        @keyframes rotateText {
          0% { transform: rotateY(90deg); filter: blur(30px); opacity: 0; }
          100% { transform: rotateY(0deg); filter: blur(0px); opacity: 1; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes popIn {
          0% { transform: scale(0.5); opacity: 0; }
          70% { transform: scale(1.1); }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }
        .animate-popIn {
          animation: popIn 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards;
        }
      `}</style>
    </div>
  )
}
