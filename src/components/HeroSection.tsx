import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <img
        src={heroBg}
        alt="Corporate skyline"
        width={1920}
        height={1080}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, hsl(220 25% 7% / 0.4) 0%, hsl(220 25% 7% / 0.85) 100%)" }}
      />
      <div className="relative z-10 text-center px-6 animate-fade-up">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight mb-4">
          Welcome to <span className="accent-text">Business Club</span>
        </h1>
        <p className="text-lg md:text-xl text-foreground/70 font-body font-light tracking-wide mb-10">
          Technology Students' Gymkhana, IIT Kharagpur
        </p>
        <button
          onClick={scrollToAbout}
          className="px-8 py-3 border border-primary text-primary font-body font-medium text-sm uppercase tracking-widest hover:bg-primary hover:text-primary-foreground transition-all duration-300"
        >
          Learn More
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
