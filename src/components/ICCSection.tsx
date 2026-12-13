import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 9500, suffix: "+", label: "Participants" },
  { value: 55, suffix: "+", label: "International Teams" },
  { value: 500000, prefix: "₹",label: "Prize" },
  { value: 650, suffix: "+", label: "Institutes" },
];

const useCountUp = (target: number, trigger: boolean, duration = 2000) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [trigger, target, duration]);
  return count;
};

const StatCard = ({ value, prefix = "", suffix = "", label, trigger, delay }: { value: number; prefix?: string; suffix?: string; label: string; trigger: boolean; delay: number }) => {
  const count = useCountUp(value, trigger);
  return (
    <div
      className="text-center group transition-all duration-700 hover:scale-110 cursor-pointer px-1 sm:px-4 py-6 rounded-lg hover:bg-primary/5"
      style={{ transitionDelay: `${delay}ms`, opacity: trigger ? 1 : 0, transform: trigger ? "translateY(0)" : "translateY(20px)" }}
    >
      <div className="text-xl min-[360px]:text-2xl sm:text-5xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-stat font-bold whitespace-nowrap accent-text mb-2 group-hover:drop-shadow-lg transition-all duration-300">
        {prefix}{count.toLocaleString("en-IN")}{suffix}
      </div>
      <p className="text-foreground/60 font-body text-sm uppercase tracking-wider group-hover:text-primary group-hover:font-semibold transition-all duration-300">{label}</p>
    </div>
  );
};

const ICCSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-24 px-6 bg-background relative overflow-hidden" ref={ref}>
      {/* Subtle bg pattern */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, hsl(var(--primary)) 1px, transparent 0)", backgroundSize: "40px 40px" }} />
      
      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Indian Case <span className="accent-text">Challenge</span>
          </h2>
          <div className="section-divider mb-6" />
          <p className="text-foreground/60 font-body max-w-2xl mx-auto">
           The Indian Case Challenge (ICC) is Asia’s largest Business Strategy Case Study Study Competition, hosted by the Business Club in collaboration with Kshitij, IIT Kharagpur’s Techno-Management fest.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8 md:gap-12">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} {...stat} trigger={visible} delay={i * 150} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ICCSection;
