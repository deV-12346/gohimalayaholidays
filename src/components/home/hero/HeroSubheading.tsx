
export default function HeroSubheading() {
  return (
    <p
      className="hero-sub mx-auto mt-6"
      style={{
        fontSize: "clamp(1rem, 2.2vw, 1.3rem)",
        color: "rgba(230,225,255,0.85)",
        maxWidth: "480px",
        lineHeight: 1.6,
        textShadow: "0 1px 12px rgba(0,0,0,0.5)",
      }}
    >
      Breathtaking peaks, ancient valleys, and adventures waiting beyond
      the horizon.
    </p>
  );
}
