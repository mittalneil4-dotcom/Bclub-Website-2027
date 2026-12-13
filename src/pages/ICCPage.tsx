import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Trophy, FileText, ListChecks, ArrowRight, Users } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ICC_REGISTRATION_OPEN } from "@/config";

const typeLines = [
  "Indian Case Challenge, 2027",
  "Business Club, IIT Kharagpur",
  "Coming Soon!",
];

const TypedText = () => {
  const [lineIndex, setLineIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = typeLines[lineIndex];
    let delay = deleting ? 40 : 75;

    if (!deleting && text === current) {
      delay = 2200;
    } else if (deleting && text === "") {
      delay = 350;
    }

    const t = setTimeout(() => {
      if (!deleting && text === current) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setLineIndex((lineIndex + 1) % typeLines.length);
      } else {
        setText(deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1));
      }
    }, delay);

    return () => clearTimeout(t);
  }, [text, deleting, lineIndex]);

  return (
    <h1 className="text-4xl md:text-6xl font-display font-bold min-h-[7rem] md:min-h-[9rem] flex items-center justify-center">
      <span className="text-foreground">
        {text}
        <span className="inline-block w-[3px] h-8 md:h-12 ml-1 bg-primary animate-pulse align-middle" />
      </span>
    </h1>
  );
};

interface TimelineEntry {
  title: string;
  year: string;
  copy: string;
}

const timeline: TimelineEntry[] = [
  {
    title: "GOLDEN YEAR",
    year: "2012",
    copy: "The first ICC was held - started by the governing batch, inspired by an international case challenge in Germany.",
  },
  {
    title: "INITIAL EXPANSION INTO NEW HORIZONS",
    year: "2013-14",
    copy: "A ₹60k cash prize was introduced in 2014 with PFC and Unique Integrated HVAC as sponsors.",
  },
  {
    title: "FEATHER IN THE CAP",
    year: "2015-16",
    copy: "1700 participants and a ₹50k prize; ITC and CIMA sponsored alongside Kshitij.",
  },
  {
    title: "COMING A LONG WAY",
    year: "2017-18",
    copy: "Collaborated with Ecell & Kshitij; grew from 300 to 400 teams with a ₹70k prize.",
  },
  {
    title: "RISE TO THE GLOBAL STAGE",
    year: "2020",
    copy: "Became global — 1800 students worldwide, teams from the University of Dhaka, ₹90k prize.",
  },
  {
    title: "OVERCOMING A CHALLENGING TRIAL",
    year: "2021",
    copy: "Fully online with Jindal Stainless as sponsor; 3200 registrations including NUS, Yonsei, and the University of Alberta.",
  },
  {
    title: "REACHING NEW HEIGHTS",
    year: "2022",
    copy: "Online, in association with Kshitij; 3900+ students, 48 international teams, ₹1.5L prize.",
  },
  {
    title: "RESURGENCE IN BRILLIANCE",
    year: "2023",
    copy: "Returned in-person after a two-year hiatus; 1500+ teams and 5000+ participants, ₹1.5L prize.",
  },
  {
    title: "ELEVATING EXCELLENCE",
    year: "2024",
    copy: "650+ institutions, in-person, ₹1.75L prize.",
  },
  {
    title: "ASCENT TO NEW SUMMITS",
    year: "2025",
    copy: "7200+ registrations reaching 3L+ individuals, ₹1.75L prize — billed as Asia's largest case competition.",
  },
  {
    title: "REDEFINING EXCELLENCE",
    year: "2026",
    copy: "9,600+ registrations reaching 3L+ individuals, and a ₹5L prize pool - ICC 2026 marks another milestone in its journey as Asia's largest case competition.",
  },
];

const InfoCard = ({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof FileText;
  title: string;
  children: React.ReactNode;
}) => (
  <Dialog>
    <DialogTrigger asChild>
      <button className="card-glass rounded-xl p-8 text-center group hover:border-primary/30 transition-all duration-500 hover:-translate-y-1 w-full">
        <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-primary/20 transition-colors">
          <Icon className="w-7 h-7 text-primary" />
        </div>
        <h3 className="text-xl font-display font-bold mb-2">{title}</h3>
        <span className="text-xs font-body uppercase tracking-wider text-primary">
          View Details
        </span>
      </button>
    </DialogTrigger>
    <DialogContent className="max-w-lg border-primary/20 bg-[#111]">
      <DialogHeader>
        <DialogTitle className="font-display text-2xl text-primary">{title}</DialogTitle>
      </DialogHeader>
      <div className="font-body text-foreground/70 leading-relaxed">
        {children}
      </div>
    </DialogContent>
  </Dialog>
);

const ICCPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-40 pb-24 px-6 text-center">
        <div className="container mx-auto max-w-4xl">
          <TypedText />
          <div className="section-divider my-8" />
          <p className="text-foreground/60 font-body max-w-2xl mx-auto text-lg leading-relaxed">
            The Indian Case Challenge is one of the largest case study competitions in India
            with a worldwide participation. The competition is organized by Business Club,
            IIT Kharagpur. The 15th Edition of ICC will be held in January in association
            with Kshitij, the annual Techno-management fest of IIT Kharagpur.
          </p>
          <div className="flex justify-center mt-10">
            {ICC_REGISTRATION_OPEN ? (
              <Link
                to="/icc/register"
                className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-primary-foreground font-body text-sm uppercase tracking-widest hover:bg-primary/90 transition-all duration-300"
              >
                Register Now <ArrowRight size={16} />
              </Link>
            ) : (
              <span className="inline-flex items-center gap-2 px-8 py-3 border border-primary text-primary font-body font-sm uppercase tracking-widest opacity-80">
                Registration Opens Soon
              </span>
            )}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-3xl">
          <div className="text-center mb-10">
            <p className="text-primary font-body text-sm uppercase tracking-widest mb-3">Overview</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              About <span className="accent-text">ICC</span>
            </h2>
            <div className="section-divider" />
          </div>
          <div className="space-y-4 font-body text-foreground/70 leading-relaxed text-lg">
            <p className="text-lg">
              The{" "}
              <span className="text-primary font-semibold">Indian Case Challenge</span>, hosted
              annually by Business Club, IIT Kharagpur, is India's Largest Business Case
              Competition. The 15th Edition of the ICC is brought to you in association with
              Kshitij, IIT Kharagpur.
            </p>
            <p>
              ICC 2027 will give you the opportunity to compete against the greatest business
              minds from across the world, along with huge cash prizes. The previous edition
              of ICC attracted over 7200 participants, including 48 international teams.
            </p>
          </div>
        </div>
      </section>

      {/* Format & Rules */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <p className="text-primary font-body text-sm uppercase tracking-widest mb-3">Structure</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              Competition <span className="accent-text">Overview</span>
            </h2>
            <div className="section-divider" />
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <InfoCard icon={FileText} title="Format">
              <div className="max-h-[60vh] overflow-y-auto space-y-4 text-left">
                <p>The event will be conducted in two stages.</p>

                <h4 className="font-bold text-foreground">Stage 1: Prelims</h4>
                <ul className="list-disc pl-5 space-y-2">
                  <li>The preliminary problem statement will be sent to the participating teams once they register on the portal.</li>
                  <li>The dates for registrations will be declared soon. All participants must strictly abide by them.</li>
                  <li>The result of the prelims will be communicated through email, and the final list of qualified teams will be announced through Business Club, IIT Kharagpur's social media pages, after which we shall move to Stage 2.</li>
                </ul>

                <h4 className="font-bold text-foreground">Stage 2: Finals</h4>
                <ul className="list-disc pl-5 space-y-2">
                  <li>All the shortlisted teams shall receive the final case.</li>
                  <li>The finalists would present their solution for the final case during Kshitij (tentatively the third week of January), 2027.</li>
                  <li>Under no circumstances will a modification of team members be permitted, once the preliminary solution is submitted.</li>
                </ul>
              </div>
            </InfoCard>
            <InfoCard icon={ListChecks} title="Rules">
              <ul className="max-h-[60vh] overflow-y-auto list-disc pl-5 space-y-2 text-left">
                <li>Prior registration is mandatory for participation.</li>
                <li>Each team must have at least 3 and at most 6 members.</li>
                <li>Students from different colleges can be in the same team.</li>
                <li>Both undergraduate and postgraduate students are allowed to participate.</li>
                <li>Teams must mention the names of the members, their respective colleges and contact details on the first page of the report.</li>
                <li>Plagiarism will not be tolerated.</li>
                <li>All decisions made by the judges and Business Club, IIT Kharagpur will be final and binding.</li>
              </ul>
            </InfoCard>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-16">
            <p className="text-primary font-body text-sm uppercase tracking-widest mb-3">Our Journey</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
              A Legacy of <span className="accent-text">Excellence</span>
            </h2>
            <div className="section-divider" />
            <p className="text-foreground/50 font-body mt-6">From Golden Beginnings to Asia's Largest Case Competition.</p>
          </div>

          <div className="relative">
            <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/50 to-transparent" />

            <div className="space-y-10">
              {timeline.map((entry, i) => {
                const left = i % 2 === 0;
                return (
                  <div key={i} className="relative md:grid md:grid-cols-2 md:gap-16 items-center">
                    <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-primary bg-background z-10" />
                    {left ? (
                      <div className="md:text-right md:pr-8">
                        <div className="card-glass rounded-xl p-6 group hover:border-primary/30 hover:scale-[1.02] transition-all duration-500">
                          <span className="text-3xl font-display font-bold text-primary">{entry.year}</span>
                          <h4 className="text-sm font-body font-semibold tracking-widest uppercase text-foreground/50 mt-2 mb-3">
                            {entry.title}
                          </h4>
                          <p className="text-sm font-body text-foreground/60 leading-relaxed">{entry.copy}</p>
                        </div>
                      </div>
                    ) : (
                      <div className="hidden md:block" />
                    )}
                    {!left ? (
                      <div className="md:pl-8">
                        <div className="card-glass rounded-xl p-6 group hover:border-primary/30 hover:scale-[1.02] transition-all duration-500">
                          <span className="text-3xl font-display font-bold text-primary">{entry.year}</span>
                          <h4 className="text-sm font-body font-semibold tracking-widest uppercase text-foreground/50 mt-2 mb-3">
                            {entry.title}
                          </h4>
                          <p className="text-sm font-body text-foreground/60 leading-relaxed">{entry.copy}</p>
                        </div>
                      </div>
                    ) : (
                      <div className="hidden md:block" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="text-center mt-16">
            <Link
              to="/team"
              className="inline-flex items-center gap-2 px-8 py-3 border border-primary text-primary font-body text-sm uppercase tracking-widest hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              Meet the Team Behind ICC <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ICCPage;