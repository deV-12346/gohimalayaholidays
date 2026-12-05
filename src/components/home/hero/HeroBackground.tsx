
export default function HeroBackground() {
  return (
    <video
      className="hero-video absolute inset-0 h-full w-full object-cover"
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
    >
      <source
        src="/bgg.mp4"
        type="video/mp4"
        media="(min-width: 768px)"
      />

      <source
        src="/bg.mp4"
        type="video/mp4"
        media="(max-width: 767px)"
      />
    </video>
  );
}
