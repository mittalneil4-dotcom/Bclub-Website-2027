import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Mail, Linkedin } from "lucide-react";
import adityaPhoto from "@/assets/Advisor/Aditya.jpeg";
import amanPhoto from "@/assets/Advisor/aman.jpeg";
import arnavPhoto from "@/assets/Advisor/Arnavbansal.jpeg";
import hitarthPhoto from "@/assets/Advisor/Hitarth.jpeg";
import jayveerPhoto from "@/assets/Advisor/Jayveer.jpeg";
import rashiPhoto from "@/assets/Advisor/Rashi.jpeg";
import siddhantPhoto from "@/assets/Advisor/Siddhant.jpeg";
import sudhanshuPhoto from "@/assets/Advisor/Sudhanshu.jpeg";
import manavPhoto from "@/assets/Executives/Manav.jpeg";
import shravanPhoto from "@/assets/Executives/Shravan.png";
import raghavPhoto from "@/assets/Executives/Raghav.png";
import rihandPhoto from "@/assets/Executives/Rihand.jpeg";
import anushkaPhoto from "@/assets/Executives/Anushka.jpeg";
import malavikaPhoto from "@/assets/Executives/Malavika.jpg";
import adyaPhoto from "@/assets/Executives/Adya.jpeg";
import ishanPhoto from "@/assets/Executives/Ishan.jpg";

interface Person {
  name: string;
  role: string;
  email?: string;
  linkedin?: string;
  photo?: string;
}

const execTeam: Person[] = [
  { name: "Manav Sanghavi", role: "Governor", photo: manavPhoto, email: "manavsanghavi17.24@kgpian.iitkgp.ac.in", linkedin: "https://www.linkedin.com/in/manavsanghavi17/" },
  { name: "Shravan Rao", role: "Governor", photo: shravanPhoto, email: "shravanrao232006@gmail.com", linkedin: "https://www.linkedin.com/in/s-shravan-rao-890b27324/" },
  { name: "Raghav Sharma", role: "Head Analytics", photo: raghavPhoto, email: "raghavfrombclub@gmail.com", linkedin: "https://www.linkedin.com/in/raghav--sharma-rs/" },
  { name: "Rihand Mishra", role: "Head Analytics", photo: rihandPhoto, email: "rihand.mishra3@gmail.com", linkedin: "https://www.linkedin.com/in/rihand-mishra/" },
  { name: "Anushka Sharma", role: "Head Finance", photo: anushkaPhoto, email: "anushka.bclub.iitkgp@gmail.com", linkedin: "https://www.linkedin.com/in/anushka-sharma-7a1b13337/" },
  { name: "Malavika Binosh", role: "Head Finance", photo: malavikaPhoto, email: "m96309977@gmail.com", linkedin: "https://www.linkedin.com/in/malavika-binosh-a1134a323/" },
  { name: "Adya Gulati", role: "Head Strategy", photo: adyaPhoto, email: "adyagulatifrombclub@gmail.com", linkedin: "https://www.linkedin.com/in/adyagulati/" },
  { name: "Ishan Agrawal", role: "Head Strategy", photo: ishanPhoto, email: "agrawal.ishan20@gmail.com", linkedin: "https://www.linkedin.com/in/ishan-agrawal-7725b9213/" },
];

const advisors: Person[] = [
  { name: "Aman Samriya", role: "Advisor", photo: amanPhoto, email: "amansambclub22@gmail.com", linkedin: "https://www.linkedin.com/in/aman-samriya-7726a1259/" },
  { name: "Arnav Bansal", role: "Advisor", photo: arnavPhoto, email: "arnavbansal.governor@bclub.co.in", linkedin: "https://www.linkedin.com/in/arnav-bansal-47322528b/"},
  { name: "Hitarth Vora", role: "Advisor", photo: hitarthPhoto, email: "hitarth.governor@bclub.co.in", linkedin: "https://www.linkedin.com/in/hitarth--vora/" },
  { name: "Siddhant Yadav", role: "Advisor", photo: siddhantPhoto, email: "siddhant.analyticshead@bclub.co.in", linkedin: "https://www.linkedin.com/in/siddhant-yadav-67364a27b/" },
  { name: "Aditya Biswas", role: "Advisor", photo: adityaPhoto, email: "adityabiswas@bclub.co.in", linkedin: "https://www.linkedin.com/in/aditya-biswas-iit-kgp/" },
  { name: "Rashi Suryawanshi", role: "Advisor", photo: rashiPhoto, email: "Rashi02.iitkgp@gmail.com", linkedin: "https://www.linkedin.com/in/rashi-suryawanshi-04a94a287/" },
  { name: "Jayveer Dodiya", role: "Advisor", photo: jayveerPhoto, email: "jayveer.strategyhead@bclub.co.in", linkedin: "https://www.linkedin.com/in/jayveersinh-dodiya-663611212/" },
  { name: "Sudhanshu Mishra", role: "Advisor", photo: sudhanshuPhoto, email: "sudhanshu.technical_head@bclub.co.in", linkedin: "https://www.linkedin.com/in/sudhanshu-mishra-6a70a3287/" },
];

const alumniGroups: { year: string; members: { name: string; role: string }[] }[] = [
  {
    year: "Heads 2024-25",
    members: [
      { name: "Anshul Trehan", role: "Governor" },
      { name: "Arnav Bansal", role: "Governor" },
      { name: "Arya Dighde", role: "Head Analytics" },
      { name: "Aman Samriya", role: "Head Finance" },
      { name: "Manya Singh Chopra", role: "Head Finance" },
      { name: "Adrika Agarwal", role: "Head Strategy" },
      { name: "Aarushi Mahajan", role: "Head Strategy" },
      { name: "Abhiram Siddanthi", role: "Head Web" },
    ],
  },
  {
    year: "Heads 2023-24",
    members: [
      { name: "Siddharth Dikshit", role: "Governor" },
      { name: "Shreeya Mishra", role: "Governor" },
      { name: "Ishaan Ray", role: "Head Analytics" },
      { name: "Lokesh Tirthani", role: "Head Analytics" },
      { name: "Adyan Rizvi", role: "Head Analytics" },
      { name: "Ojasvi R Singh", role: "Head Finance" },
      { name: "Suryaansh Jindal", role: "Head Finance" },
      { name: "Arya Vardhan Singh", role: "Head Strategy" },
      { name: "Atmajyoti Ghosh", role: "Head Strategy" },
      { name: "Jash Mody", role: "Head Strategy" },
    ],
  },
  {
    year: "Heads 2022-23",
    members: [
      { name: "Bharat Uday", role: "Governor" },
      { name: "Madiha Hanifa", role: "Governor" },
      { name: "Vaibhav Jalani", role: "Head Analytics" },
      { name: "Siddharth Madupathi", role: "Head Strategy" },
      { name: "Pragya Choudhary", role: "Head Strategy" },
      { name: "Ram Sundaram", role: "Head Finance" },
      { name: "Yuti Patel", role: "Head Finance" },
      { name: "Sai Kalyan Meghavath", role: "Head Web" },
    ],
  },
  {
    year: "Heads 2021-22",
    members: [
      { name: "Arya Uttamchandani", role: "Governor" },
      { name: "Sankalp Bose", role: "Governor" },
      { name: "Karan Uppal", role: "Head Analytics" },
      { name: "Dikshant Pratap Singh", role: "Head Analytics" },
      { name: "Arnav Bhutda", role: "Head Finance" },
      { name: "Suhas Jain", role: "Head Finance" },
      { name: "Aditya Saha", role: "Head Finance" },
      { name: "Tejaswi Pagadala", role: "Head Strategy" },
      { name: "Kashish Lundia", role: "Head Strategy" },
      { name: "Piyush Dhamane", role: "Head Web" },
      { name: "Deepansh Agarwal", role: "Head Branding and PR" },
    ],
  },
  {
    year: "Heads 2020-21",
    members: [
      { name: "Aryan Saxena", role: "Governor" },
      { name: "Lakshraj Doshi", role: "Governor" },
      { name: "Shashank Singh", role: "Governor" },
      { name: "Arusarka Bose", role: "Head Analytics" },
      { name: "Naman Paharia", role: "Head Analytics" },
      { name: "Abhinav Bohra", role: "Head Analytics" },
      { name: "Sayantan Das", role: "Head Finance" },
      { name: "Lakshiyata Chhajer", role: "Head Finance" },
      { name: "Amur Khandelwal", role: "Head Finance" },
      { name: "Shivam", role: "Head Strategy" },
      { name: "Gaurav Joshi", role: "Head Strategy" },
      { name: "Inakshi Kar", role: "Head Strategy" },
    ],
  },
  {
    year: "Heads 2019-20",
    members: [
      { name: "Aditya Parashar", role: "Governor" },
      { name: "Deepankar Sachdeva", role: "Governor" },
      { name: "Chinmay Singh", role: "Head Analytics" },
      { name: "Amrit Goswami", role: "Head Analytics" },
      { name: "Karan Mahajan", role: "Head Analytics" },
      { name: "Shreyansh Jain", role: "Head Finance" },
      { name: "Vikrant Gupta", role: "Head Finance" },
      { name: "Tushar Mohandas", role: "Head Strategy" },
      { name: "Tushar Singla", role: "Head Strategy" },
      { name: "Aditya Singhania", role: "Head Technical" },
    ],
  },
  {
    year: "Heads 2018-19",
    members: [
      { name: "Aman Sharma", role: "Governor" },
      { name: "Nikita Kisore", role: "Governor" },
      { name: "Yash Jain", role: "Head Analytics" },
      { name: "Amandeep Singh", role: "Head Finance" },
      { name: "Puneet Pansari", role: "Head Finance" },
      { name: "Amit Gunjan", role: "Head Strategy" },
      { name: "Yogshree Choukse", role: "Head Strategy" },
    ],
  },
  {
    year: "Heads 2017-18",
    members: [
      { name: "Harsh Agarwal", role: "Governor" },
      { name: "Hitendra Pratap", role: "Governor" },
      { name: "Shubhra Agarwal", role: "Governor" },
      { name: "Ankit Agarwal", role: "Head Analytics" },
      { name: "Subham Rajgaria", role: "Head Analytics" },
      { name: "Rajat Ragha", role: "Head Finance" },
      { name: "Shubham Sharma", role: "Head Finance" },
      { name: "Shubham Maheshwari", role: "Head Strategy" },
      { name: "Rahul Raj", role: "Head Blogs and Articles" },
      { name: "Anjali Bharti", role: "Head Design" },
    ],
  },
  {
    year: "Heads 2016-17",
    members: [
      { name: "Priya Mehta", role: "Governor" },
      { name: "Kumar Sparsh", role: "Governor" },
      { name: "Udit Sarin", role: "Governor" },
      { name: "Charu Agarwal", role: "Head Analytics" },
      { name: "Shwetha Krishnamurthy", role: "Head Analytics" },
      { name: "Debjyoti Chakrabarti", role: "Head Finance" },
      { name: "Medha Asija", role: "Head Consultancy" },
      { name: "Shubham Singhal", role: "Head Technical" },
      { name: "Vaibhav Chauhan", role: "Head Technical" },
    ],
  },
  {
    year: "Heads 2015-16",
    members: [
      { name: "Ashutosh Dwivedi", role: "Governor" },
      { name: "Nishant Jayaswal", role: "Governor" },
      { name: "Shiladitya Saha", role: "Governor" },
      { name: "Raunak Chitlangia", role: "Head Analytics" },
      { name: "Shubhrit Agarwal", role: "Head Analytics" },
      { name: "Manik Aggarwal", role: "Head Consultancy" },
      { name: "Dhruva Ratanpura", role: "Head Finance" },
      { name: "Murtaza Phalasiya", role: "Head Technical" },
      { name: "Rajat Bhavnani", role: "Head Technical" },
      { name: "Rihen Chheda", role: "Head Logistics" },
      { name: "Ritwik Bajaj", role: "Head Logistics" },
    ],
  },
  {
    year: "Heads 2014-15",
    members: [
      { name: "Sarthak Badjatiya", role: "Governor" },
      { name: "Shramajit Gupta", role: "Governor" },
      { name: "Virendra Singh", role: "Governor" },
      { name: "Pranay Yadav", role: "Head Analytics" },
      { name: "Pratyush Devliyal", role: "Head Consultancy" },
      { name: "Umang Mavani", role: "Head Finance" },
      { name: "Ravikiran Shinde", role: "Head Technical" },
    ],
  },
];

const founders = ["Shailesh Gupta", "Sudipto Sannigrahi", "Srichandana Sanjeev", "Harsh Gupta", "Mayank Mundra"];

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

const MemberCard = ({ person }: { person: Person }) => (
  <div className="rounded-2xl p-6 text-center bg-white/[0.04] backdrop-blur-xl border border-white/[0.1] shadow-xl shadow-black/10 hover:bg-white/[0.08] hover:border-primary/40 hover:-translate-y-2 transition-all duration-300">
    <div className="w-28 h-28 rounded-full mx-auto mb-4 overflow-hidden border-2 border-white/15 ring-1 ring-primary/20 group-hover:border-primary/50 group-hover:ring-primary/40 transition-all duration-300 shadow-lg shadow-black/30">
      {person.photo ? (
        <img src={person.photo} alt={person.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-primary/10">
          <span className="font-display font-bold text-3xl text-primary">{initials(person.name)}</span>
        </div>
      )}
    </div>
    <h3 className="font-display font-bold text-lg">{person.name}</h3>
    <p className="text-foreground/50 font-body text-sm mb-4">{person.role}</p>
    <div className="flex justify-center gap-3">
      {person.email ? (
        <a
          href={`mailto:${person.email}`}
          title={person.email}
          className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center text-primary/80 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors duration-300"
        >
          <Mail size={16} />
        </a>
      ) : (
        <span
          title="Email coming soon"
          className="w-9 h-9 rounded-full bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-foreground/20 cursor-not-allowed"
        >
          <Mail size={16} />
        </span>
      )}
      {person.linkedin ? (
        <a
          href={person.linkedin}
          target="_blank"
          rel="noreferrer"
          title="LinkedIn"
          className="w-9 h-9 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center text-primary/80 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors duration-300"
        >
          <Linkedin size={16} />
        </a>
      ) : (
        <span
          title="LinkedIn coming soon"
          className="w-9 h-9 rounded-full bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-foreground/20 cursor-not-allowed"
        >
          <Linkedin size={16} />
        </span>
      )}
    </div>
  </div>
);

const SectionHeader = ({ kicker, title, accent }: { kicker: string; title: string; accent: string }) => (
  <div className="text-center mb-12">
    <p className="text-primary font-body text-sm uppercase tracking-widest mb-3">{kicker}</p>
    <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
      {title} <span className="accent-text">{accent}</span>
    </h2>
    <div className="section-divider" />
  </div>
);

const TeamPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-20 animate-fade-up">
            <p className="text-primary font-body text-sm uppercase tracking-widest mb-3">Meet The People</p>
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-4">
              Our <span className="accent-text">Team</span>
            </h1>
            <div className="section-divider mb-6" />
            <p className="text-foreground/60 font-body max-w-2xl mx-auto">
              The people behind Business Club
            </p>
          </div>

          {/* Executive Team */}
          <div className="mb-20">
            <SectionHeader kicker="Current Core" title="Executive" accent="Team" />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {execTeam.map((person) => (
                <MemberCard key={person.name} person={person} />
              ))}
            </div>
          </div>

          {/* Advisors */}
          <div className="mb-20">
            <SectionHeader kicker="Guiding Us" title="Our" accent="Advisors" />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {advisors.map((person) => (
                <MemberCard key={person.name} person={person} />
              ))}
            </div>
          </div>

          {/* Alumni */}
          <div className="mb-20">
            <SectionHeader kicker="The Legacy" title="Our" accent="Alumni" />
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-10">
              {alumniGroups.map((group) => (
                <div key={group.year} className="card-glass rounded-xl p-8 hover:border-primary/30 transition-colors duration-300">
                  <h3 className="text-2xl font-display font-bold accent-text mb-6 pb-3 border-b border-border/30">{group.year}</h3>
                  <div className="space-y-4">
                    {group.members.map((member) => (
                      <div key={`${group.year}-${member.name}`} className="flex items-baseline justify-between gap-4 text-[15px] font-body">
                        <span className="text-foreground/85 font-medium">{member.name}</span>
                        <span className="text-foreground/45 text-xs uppercase tracking-wide whitespace-nowrap">{member.role}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Founders */}
          <div>
            <SectionHeader kicker="Where It All Began" title="Our" accent="Founders" />
            <div className="flex flex-wrap justify-center gap-8">
              {founders.map((name) => (
                <div key={name} className="card-glass rounded-xl px-10 py-6 text-center hover:border-primary/30 hover:-translate-y-1 transition-all duration-300">
                  <div className="w-16 h-16 rounded-full mx-auto mb-3 bg-primary/10 border-2 border-primary/20 flex items-center justify-center">
                    <span className="font-display font-bold text-xl text-primary">{initials(name)}</span>
                  </div>
                  <h3 className="font-display font-bold">{name}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default TeamPage;
