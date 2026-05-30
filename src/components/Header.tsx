import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/contact", label: "Contact" },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => { setIsOpen(false); }, [location.pathname]);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <header
      className={cn(
        "bg-brand-dark/95 backdrop-blur-md text-primary-foreground w-full z-50 sticky top-0 transition-all duration-300",
        scrolled && "shadow-lg shadow-black/30 bg-brand-dark"
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-[60px] md:h-[70px]">
          <Link to="/" className="flex items-center gap-2 sm:gap-2.5 no-underline shrink-0 group">
            <span className="bg-brand-yellow text-brand-dark px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg font-extrabold text-lg sm:text-xl group-hover:shadow-md group-hover:shadow-brand-yellow/30 transition-shadow">
              G
            </span>
            <div className="min-w-0">
              <div className="text-primary-foreground font-bold text-base sm:text-lg font-montserrat truncate">Gabekile Projects</div>
              <small className="text-primary-foreground/50 text-[0.6rem] sm:text-[0.7rem] block truncate">
                General Building • Civil • Mechanical • Electrical • Project Management
              </small>
            </div>
          </Link>

          <button
            className="md:hidden bg-transparent border-none text-primary-foreground text-2xl cursor-pointer p-2 -mr-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>

          <nav className="hidden md:flex">
            <ul className="flex list-none gap-0.5 lg:gap-1">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className={cn(
                      "text-primary-foreground/80 no-underline px-3 lg:px-4 py-2 transition-all rounded-lg font-medium text-sm lg:text-base relative",
                      location.pathname === link.to
                        ? "text-brand-yellow bg-brand-yellow/10"
                        : "hover:text-brand-yellow hover:bg-primary-foreground/5"
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {/* Mobile menu overlay */}
      <div
        className={cn(
          "md:hidden fixed inset-0 top-[60px] bg-black/60 backdrop-blur-sm z-[998] transition-opacity duration-300",
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setIsOpen(false)}
      />

      {/* Mobile menu panel */}
      <nav
        className={cn(
          "md:hidden fixed top-[60px] left-0 w-[75%] max-w-[300px] h-[calc(100vh-60px)] bg-brand-dark z-[999] shadow-2xl transition-transform duration-300 ease-out overflow-y-auto border-r border-brand-yellow/10",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <ul className="flex flex-col list-none p-0 pt-2">
          {navLinks.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "block px-6 py-4 text-primary-foreground no-underline transition-all text-lg",
                  location.pathname === link.to
                    ? "text-brand-yellow bg-brand-yellow/5 border-l-[3px] border-brand-yellow"
                    : "hover:text-brand-yellow hover:bg-primary-foreground/5 border-l-[3px] border-transparent"
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
