import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ICCRegistrationForm from "@/components/ICCRegistrationForm";
import { ICC_REGISTRATION_OPEN } from "@/config";
import { MAX_MEMBERS, MIN_MEMBERS } from "@/lib/iccRegistration";

const ICCRegisterPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-3xl">
          <Link
            to="/icc"
            className="inline-flex items-center gap-2 text-sm text-foreground/50 hover:text-primary transition-colors mb-8 font-body"
          >
            <ArrowLeft size={14} />
            Back to ICC
          </Link>

          <div className="text-center mb-12 animate-fade-up">
            <p className="text-primary font-body text-sm uppercase tracking-widest mb-3">Indian Case Challenge 2027</p>
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-4">
              Team <span className="accent-text">Registration</span>
            </h1>
            <div className="section-divider mb-6" />
            <p className="text-foreground/60 font-body max-w-xl mx-auto">
              Register your team of {MIN_MEMBERS} to {MAX_MEMBERS} members. Member 1 is the team leader and our
              main point of contact.
            </p>
          </div>

          {ICC_REGISTRATION_OPEN ? (
            <ICCRegistrationForm />
          ) : (
            <div className="card-glass rounded-xl p-8 text-center">
              <p className="font-body text-foreground/70">
                Registration for ICC 2027 opens soon. Check back here, or follow us for the announcement.
              </p>
            </div>
          )}
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default ICCRegisterPage;
