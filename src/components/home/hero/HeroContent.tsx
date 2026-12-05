
import HeroHeading from "./HeroHeading";
import HeroSubheading from "./HeroSubheading";
import HeroButtons from "./HeroButtons";

export default function HeroContent() {
  return (
    <div className="hero-content max-w-4xl text-center">
      <HeroHeading />
      <HeroSubheading />
      <HeroButtons />
    </div>
  );
}
