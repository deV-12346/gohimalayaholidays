"use client"
import HeroBackground from "./HeroBackground"
import HeroContent from "./HeroContent"
import HeroOverlay from "./HeroOverlay"
import useHeroAnimation from "./useHeroAnimation"

export default function HeroSection() {
  const container = useHeroAnimation()

  return (
    <section
      ref={container}
      className="relative h-screen overflow-hidden"
      style={{ background: "#0a0818" }}>
      <HeroBackground />
      <HeroOverlay />
      <div className="relative z-10 flex h-full items-center justify-center px-6">
        <HeroContent />
      </div>
    </section>
  )
}
