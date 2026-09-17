import about1 from "@/assets/about-1.jpg";
import about2 from "@/assets/about-2.jpg";
import about3 from "@/assets/about-3.jpg";
import { useEffect, useRef, useState } from "react";

const AboutSection = () => {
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
    <section id="about" className="py-24 px-6 bg-background" ref={ref}>
      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Gallery */}
          <div className={`relative transition-all duration-1000 ${visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden aspect-[4/3] group">
                  <img src={about1} alt="Team meeting" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" loading="lazy" width={800} height={600} />
                </div>
                <div className="rounded-2xl overflow-hidden aspect-square group">
                  <img src={about3} alt="Networking event" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" loading="lazy" width={600} height={800} />
                </div>
              </div>
              <div className="pt-8">
                <div className="rounded-2xl overflow-hidden aspect-[3/4] group">
                  <img src={about2} alt="Presentation" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" loading="lazy" width={800} height={600} />
                </div>
              </div>
            </div>
            {/* Decorative accent */}
            <div className="absolute -bottom-4 -left-4 w-24 h-24 border-2 border-primary/30 rounded-2xl -z-10" />
            <div className="absolute -top-4 -right-4 w-16 h-16 border-2 border-primary/20 rounded-full -z-10" />
          </div>

          {/* Text */}
          <div className={`transition-all duration-1000 delay-300 ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}>
            <p className="text-primary font-body text-sm uppercase tracking-widest mb-3">About Us</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              We are a Knowledge based <span className="accent-text">society in IIT Kharagpur</span>
            </h2>
            <div className="section-divider !mx-0 mb-8" />
            <p className="text-foreground/70 font-body leading-relaxed mb-6">
              Business Club, IIT Kharagpur, also known as BClub, is a student-run organization that provides a platform for students to learn about and explore the world of business. It is one of the largest and most active student organizations on campus, with over 70 members.
              </p>
            <p className="text-foreground/70 font-body leading-relaxed mb-6">
              The business club bridges the gap between business and technology, equipping students with skills and knowledge to succeed in the business world. It organizes various events, including workshops, seminars, webinars, knowledge meets, and case competitions.
              </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
