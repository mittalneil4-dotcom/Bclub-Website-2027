import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Mail, MapPin, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { CONTACT_ENDPOINT } from "@/config";

const ContactPage = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const body = new URLSearchParams(form);
      const res = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        body,
        redirect: "follow",
      });
      await res.text();
      alert("Your message has been sent. We will get back to you soon!");
      setForm({ name: "", email: "", message: "" });
    } catch {
      alert("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16 animate-fade-up">
            <p className="text-primary font-body text-sm uppercase tracking-widest mb-3">Get In Touch</p>
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-4">
              Contact <span className="accent-text">Us</span>
            </h1>
            <div className="section-divider mb-6" />
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-display font-bold mb-6">Let's Connect</h2>
              <p className="text-foreground/60 font-body text-sm leading-relaxed mb-8">
                Whether you're interested in partnering with us or simply want to learn more, we'd love to hear from you.
              </p>
              <div className="space-y-6">
                {[
                  { icon: Mail, label: "info.businessclub.iitkgp@gmail.com" },
                  { icon: MapPin, label: "Technology Students' Gymkhana, IIT Kharagpur, WB 721302" },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-4 h-4 text-primary" />
                    </div>
                    <p className="text-foreground/60 font-body text-sm pt-2">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div className="card-glass rounded-xl p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-body uppercase tracking-wider text-foreground/40 mb-2">Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full bg-muted border border-border/50 rounded-md px-4 py-3 text-sm font-body text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary/50 transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-xs font-body uppercase tracking-wider text-foreground/40 mb-2">Email</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-muted border border-border/50 rounded-md px-4 py-3 text-sm font-body text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary/50 transition-colors"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className="block text-xs font-body uppercase tracking-wider text-foreground/40 mb-2">Message</label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={5}
                    className="w-full bg-muted border border-border/50 rounded-md px-4 py-3 text-sm font-body text-foreground placeholder:text-foreground/30 focus:outline-none focus:border-primary/50 transition-colors resize-none"
                    placeholder="Your message..."
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-md font-body font-medium text-sm uppercase tracking-wider hover:bg-primary/90 transition-colors disabled:opacity-60"
                >
                  {submitting ? "Sending..." : "Send Message"} <Send size={16} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default ContactPage;
