import { TrendingUp, Target, BarChart3 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const wings = [
  {
    icon: BarChart3,
    title: "Analytics",
    description:
      "The Analytics wing runs hands-on data science and machine learning sessions, workshops and webinars with industry professionals, covering everything from Python fundamentals and predictive modelling to deep learning and Generative AI.",
    highlights: [
      "Python for Data & Pre-processing",
      "Supervised & Unsupervised Learning",
      "Tree Models, Ensembles & Boosting",
      "Neural Networks & Transformers",
      "RAG & Applied Generative AI",
    ],
  },
  {
    icon: TrendingUp,
    title: "Finance",
    description:
      "The Finance wing organises workshops, trading sessions and mentorship with finance professionals and institutions, guiding members through investing and analysis, corporate finance, valuation, derivatives and portfolio construction.",
    highlights: [
      "Trading, Technical & Fundamental Analysis",
      "Corporate Finance & Valuations",
      "Macro & Micro Economics",
      "Derivatives & Risk Management",
      "Portfolio Construction & Planning",
    ],
  },
{
    icon: Target,
    title: "Strategy",
    description:
      "The Strategy wing sharpens business acumen through case competitions, mock interviews and industry sessions, building strengths in competitive and growth strategy, game theory, GTM planning, supply chains, M&A and full product lifecycle.",
    highlights: [
      "Competitive & Growth Strategy",
      "Game Theory for Business",
      "Case Interviews & Guesstimates",
      "Marketing & Go-To-Market",
      "Supply Chain, M&A & Product",
    ],
  },
];

const WingsSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-24 px-6 bg-secondary/30" ref={ref}>
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <p className="text-primary font-body text-sm uppercase tracking-widest mb-3">Our Verticals</p>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
            Wings of <span className="accent-text">the Club</span>
          </h2>
          <div className="section-divider mb-6" />
          <p className="text-foreground/60 font-body max-w-2xl mx-auto">
           Business Club runs three wings, each offering guided sessions, workshops and webinars.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {wings.map((wing, i) => (
            <div
              key={wing.title}
              className={`card-glass rounded-xl p-8 group hover:border-primary hover:shadow-xl transition-all duration-500 hover:-translate-y-3 cursor-pointer ${
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ 
                transitionDelay: `${i * 200}ms`,
                boxShadow: 'var(--card-shadow, none)'
              }}
            >
              <div className="w-14 h-14 rounded-lg bg-primary/15 flex items-center justify-center mb-6 group-hover:bg-primary/30 group-hover:shadow-lg transition-all duration-300 group-hover:scale-110" style={{boxShadow: 'none'}}>
                <wing.icon className="w-7 h-7 text-primary group-hover:drop-shadow-lg transition-all duration-300" />
              </div>
              <h3 className="text-2xl font-display font-bold mb-4 group-hover:text-primary transition-colors duration-300">{wing.title}</h3>
              <p className="text-foreground/60 font-body text-sm leading-relaxed mb-6 group-hover:text-foreground/80 transition-colors duration-300">
                {wing.description}
              </p>
              <div className="space-y-2">
                {wing.highlights.map((h) => (
                  <div key={h} className="flex items-center gap-2 text-sm text-foreground/50 font-body group-hover:text-foreground/70 transition-colors duration-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary/80 group-hover:bg-primary transition-all duration-300 group-hover:scale-125" />
                    {h}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WingsSection;
