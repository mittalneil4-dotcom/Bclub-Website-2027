import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { NEWSLETTER_ENDPOINT } from "@/config";
import clubLogo from "@/assets/club-logo.png";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubscribe = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const body = new URLSearchParams({ email });
      const res = await fetch(NEWSLETTER_ENDPOINT, {
        method: "POST",
        body,
        redirect: "follow",
      });
      await res.text();
      alert("Thank you. You will receive updates soon");
      setEmail("");
    } catch {
      alert("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="bg-card border-t border-border/30 pt-16 pb-8 px-6">
      <div className="container mx-auto">
        {/* Newsletter */}
        <div className="card-glass rounded-2xl p-8 mb-12 flex flex-col md:flex-row items-center gap-8 w-fit max-w-full mx-auto">
          <img
            src={clubLogo}
            alt="Business Club"
            className="h-16 md:h-24 object-contain flex-shrink-0"
            loading="lazy"
          />
          <div className="flex-1 text-center">
            <h3 className="text-2xl md:text-3xl font-display font-bold mb-2">
              Subscribe to <span className="accent-text">Bclub</span> Newsletter
            </h3>
            <p className="text-foreground/50 font-body text-sm mb-4">
              Get notified with the latest updates, straight from the world of business and finance.
            </p>
            <form
              onSubmit={handleSubscribe}
              className="flex gap-2 max-w-md mx-auto"
            >
              <div className="relative flex-1">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/30" />
                <input
                  type="email"
                  name="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full bg-muted border border-border/50 rounded-md pl-10 pr-4 py-2.5 text-sm font-body text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary/50 transition-colors"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="px-4 py-2.5 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 hover:shadow-lg hover:drop-shadow-[0_0_8px_hsl(193,85%,48%,0.4)] transition-all duration-300 font-semibold disabled:opacity-60"
              >
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-display font-bold accent-text mb-4">Business Club</h3>
            <p className="text-foreground/50 font-body text-sm leading-relaxed mb-4">
              Technology Students' Gymkhana<br />IIT Kharagpur, West Bengal 721302
            </p>
            <div className="flex items-center gap-2 text-foreground/50 text-sm font-body">
              <MapPin size={14} className="text-primary" />
              IIT Kharagpur Campus
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-body uppercase tracking-widest text-primary mb-4">Quick Links</h4>
            <div className="space-y-3">
              {["ICC", "Blogs", "Modules", "Team", "Contact"].map((item) => (
                <Link key={item} to={`/${item.toLowerCase()}`} className="block text-foreground/50 font-body text-sm hover-accent group transition-all duration-300">
                  {item}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-body uppercase tracking-widest text-primary mb-4">Reach Us</h4>
            <div className="space-y-3">
              <a href="mailto:info.businessclub.iitkgp@gmail.com" className="flex items-center gap-2 text-foreground/50 font-body text-sm hover-accent transition-all duration-300">
                <Mail size={14} className="text-primary flex-shrink-0" />
                info.businessclub.iitkgp@gmail.com
              </a>
              <div className="flex items-start gap-2 text-foreground/50 font-body text-sm">
                <MapPin size={14} className="text-primary flex-shrink-0 mt-0.5" />
                Technology Students' Gymkhana, IIT Kharagpur, WB 721302
              </div>
            </div>

            {/* Social handles */}
            <div className="flex items-center gap-4 pt-2">
              <a
                href="https://www.instagram.com/bclub.iitkgp/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Business Club Instagram"
                className="w-9 h-9 rounded-md bg-primary/10 flex items-center justify-center text-foreground/60 hover:bg-primary hover:text-primary-foreground hover:shadow-lg transition-all duration-300"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://www.linkedin.com/company/bclubiitkgp/posts/?feedView=all"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Business Club LinkedIn"
                className="w-9 h-9 rounded-md bg-primary/10 flex items-center justify-center text-foreground/60 hover:bg-primary hover:text-primary-foreground hover:shadow-lg transition-all duration-300"
              >
                <Linkedin size={16} />
              </a>
              <a
                href="https://www.facebook.com/bclubkgp"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Business Club Facebook"
                className="w-9 h-9 rounded-md bg-primary/10 flex items-center justify-center text-foreground/60 hover:bg-primary hover:text-primary-foreground hover:shadow-lg transition-all duration-300"
              >
                <Facebook size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border/20 pt-8 flex items-center justify-between">
          <p className="text-foreground/30 font-body text-xs">
            © {new Date().getFullYear()} Business Club, IIT Kharagpur. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;