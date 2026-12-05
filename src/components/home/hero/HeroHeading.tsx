
import HeroWord from "./HeroWord";

export default function HeroHeading() {
  return (
    <h1
      className="font-bold leading-none tracking-tight"
      style={{
        fontSize: "clamp(2.6rem, 7vw, 5.5rem)",
        color: "#f0ecff",
        // textShadow: "0 2px 40px rgba(0,0,0,0.45)",
        letterSpacing: "-0.02em",
      }}
    >
      <HeroWord>Explore</HeroWord>{" "}
      <HeroWord >The</HeroWord>{" "}
      <HeroWord gradient>Beauty</HeroWord>

      <br />

      <HeroWord>Of</HeroWord>{" "}
      <HeroWord gradient>Himalaya</HeroWord>
    </h1>
  );
}
