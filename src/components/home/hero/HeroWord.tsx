type HeroWordProps = {
  children: string;
  gradient?: boolean;
};

export default function HeroWord({ children, gradient = false }: HeroWordProps) {
  return (
    <span className="inline-block overflow-hidden pb-2 align-bottom">
      <span className="hero-word inline-block">
        {gradient ? <span className="hero-gradient">{children}</span> : children}
      </span>
    </span>
  );
}