
type HeroWordProps = {
  children: string;
  gradient?: boolean;
};

export default function HeroWord({
  children,
  gradient = false,
}: HeroWordProps) {
  return (
    <span className="inline-block overflow-hidden pb-2 align-bottom">
      <span
        className={`hero-word inline-block ${
          gradient ? "hero-gradient" : ""
        }`}
        style={
          gradient
            ? {
                background:
                  "linear-gradient(90deg, #a78bfa, #60a5fa, #34d399, #60a5fa, #a78bfa)",
                backgroundSize: "200% auto",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }
            : undefined
        }
      >
        {children}
      </span>
    </span>
  );
}
