import cfaLogo from "@/assets/Company Logo/CFA_Institute.png";
import worldquantLogo from "@/assets/Company Logo/WorldQuant.png";
import itcLogo from "@/assets/Company Logo/ITC.png";
import eyLogo from "@/assets/Company Logo/EY.png";
import mediatekLogo from "@/assets/Company Logo/Mediatek.png";
import intelLogo from "@/assets/Company Logo/Intel.png";
import jpmcLogo from "@/assets/Company Logo/JPMC.png";
import nomuraLogo from "@/assets/Company Logo/Nomura.png";
import ibmLogo from "@/assets/Company Logo/IBM.png";
import rbiLogo from "@/assets/Company Logo/RBI.png";
import finshotsLogo from "@/assets/Company Logo/Finshots.png";

const sponsors = [
  { name: "CFA Institute", logo: cfaLogo },
  { name: "WorldQuant", logo: worldquantLogo },
  { name: "ITC Limited", logo: itcLogo },
  { name: "EY", logo: eyLogo },
  { name: "Mediatek", logo: mediatekLogo },
  { name: "Intel", logo: intelLogo },
  { name: "JP Morgan Chase & Co.", logo: jpmcLogo },
  { name: "Nomura", logo: nomuraLogo },
  { name: "IBM", logo: ibmLogo },
  { name: "Reserve Bank Of India", logo: rbiLogo },
  { name: "Finshots", logo: finshotsLogo },
];

const SponsorsSection = () => {
  return (
    <section className="py-16 px-6 bg-secondary/20 overflow-hidden">
      <div className="container mx-auto mb-10 text-center">
        <h2 className="text-3xl font-display font-bold">Partnerships and <span className="accent-text">Sponsorships</span></h2>
      </div>

      <div className="relative overflow-hidden">
        <div className="flex w-max animate-marquee whitespace-nowrap">
          {[...sponsors, ...sponsors].map((sponsor, i) => (
            <div
              key={`${sponsor.name}-${i}`}
              className="w-[220px] h-[140px] mx-4 flex-shrink-0 px-6 py-4 card-glass rounded-lg flex flex-col items-center justify-center gap-3 hover:border-primary hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer group"
            >
              <div className="h-16 w-full flex items-center justify-center overflow-hidden">
                <img
                  src={sponsor.logo}
                  alt={`${sponsor.name} logo`}
                  className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform duration-300"
                  loading="lazy"
                />
              </div>
              <span className="text-foreground/60 font-body font-semibold text-sm tracking-wide group-hover:text-primary group-hover:font-bold transition-all duration-300 text-center">
                {sponsor.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SponsorsSection;