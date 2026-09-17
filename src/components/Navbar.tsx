import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import clubLogo from "@/assets/club-logo.png";

const navItems = [
  { label: "Home", href: "/" },
  { label: "ICC", href: "/icc" },
  { label: "Blogs", href: "/blogs" },
  { label: "Modules", href: "/modules" },
  { label: "Team", href: "/team" },
  { label: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pendingAnchor = useRef<string | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const id = pendingAnchor.current;
    if (id && location.pathname === "/") {
      /* Keep retrying until the home page's #<id> section is actually mounted.
         A single rAF fires before below-the-fold sections render. */
      let attempts = 0;
      const tryScroll = () => {
        if (document.getElementById(id)) {
          pendingAnchor.current = null;
          document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        } else if (attempts++ < 30) {
          requestAnimationFrame(tryScroll);
        } else {
          pendingAnchor.current = null;
        }
      };
      tryScroll();
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    if (href.startsWith("/#")) {
      const id = href.slice(2);
      if (location.pathname === "/") {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      } else {
        /* Navigate home first, then scroll to the section once it mounts */
        pendingAnchor.current = id;
        navigate("/");
      }
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? "left-6 right-6 top-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-lg" 
        : ""
    }`}>
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img src={clubLogo} alt="Business Club Logo" className="h-10 w-10 object-contain" />
          <span className="font-display text-lg font-bold accent-text hidden sm:block">Business Club</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) =>
            item.href.startsWith("/#") ? (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.href)}
                className="text-sm font-body font-medium text-foreground/80 hover-accent tracking-wide uppercase"
              >
                {item.label}
              </button>
            ) : (
              <Link
                key={item.label}
                to={item.href}
                className="text-sm font-body font-medium text-foreground/80 hover-accent tracking-wide uppercase"
              >
                {item.label}
              </Link>
            )
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className={`md:hidden border-t border-border/20 px-6 py-4 space-y-4 ${
          isScrolled 
            ? "bg-white/10 backdrop-blur-md border border-white/20" 
            : ""
        }`}>
          {navItems.map((item) =>
            item.href.startsWith("/#") ? (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.href)}
                className="block text-sm font-body font-medium text-foreground/80 hover-accent tracking-wide uppercase"
              >
                {item.label}
              </button>
            ) : (
              <Link
                key={item.label}
                to={item.href}
                onClick={() => setMobileOpen(false)}
                className="block text-sm font-body font-medium text-foreground/80 hover-accent tracking-wide uppercase"
              >
                {item.label}
              </Link>
            )
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
