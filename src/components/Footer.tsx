import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Instagram, Facebook, Linkedin, ChevronRight } from "lucide-react";

const Footer = () => (
  <footer className="bg-brand-dark text-primary-foreground relative">
    {/* Gradient top border */}
    <div className="h-[3px] bg-gradient-to-r from-brand-yellow via-brand-accent to-brand-yellow" />

    <div className="container mx-auto px-4 pt-10 md:pt-12 pb-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 mb-10">
        {/* Col 1 - About */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-brand-yellow text-brand-dark px-2 py-0.5 rounded-lg font-extrabold text-lg">G</span>
            <h3 className="text-primary-foreground font-montserrat font-bold text-lg">Gabekile Projects</h3>
          </div>
          <p className="text-sm leading-relaxed text-primary-foreground/60">
            Our client base includes Government, Private Sector, Industrial and Corporate Clients whom we serve with the same dedication.
            <span className="italic text-brand-yellow ml-1">"We aim to excel!!!"</span>
          </p>
          <div className="flex gap-2.5 mt-5">
            {[
              { icon: Instagram, href: "#", label: "Instagram" },
              { icon: Facebook, href: "#", label: "Facebook" },
              { icon: Linkedin, href: "#", label: "LinkedIn" },
              { icon: Mail, href: "mailto:Keith.mbats@gmail.com", label: "Email" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="inline-flex justify-center items-center w-9 h-9 bg-primary-foreground/5 rounded-lg text-primary-foreground/50 transition-all hover:bg-brand-yellow hover:text-brand-dark"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Col 2 - Quick Links */}
        <div>
          <h4 className="text-brand-yellow font-montserrat font-bold text-base mb-5">Quick Links</h4>
          <ul className="list-none p-0 space-y-2.5">
            {[
              { to: "/about", label: "About Us" },
              { to: "/services", label: "Our Services" },
              { to: "/portfolio", label: "Projects" },
              { to: "/contact", label: "Contact Us" },
            ].map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="group text-primary-foreground/60 no-underline transition-colors hover:text-brand-yellow inline-flex items-center gap-1 text-sm">
                  <ChevronRight size={14} className="opacity-0 -ml-4 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3 - Contact Info */}
        <div>
          <h4 className="text-brand-yellow font-montserrat font-bold text-base mb-5">Contact Info</h4>
          <ul className="list-none p-0 space-y-3">
            <li className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-brand-yellow/10 flex items-center justify-center shrink-0">
                <MapPin size={14} className="text-brand-yellow" />
              </div>
              <a href="https://www.google.com/maps/place/White+River,+1240/" className="text-primary-foreground/60 no-underline hover:text-brand-yellow transition-colors text-sm">
                30 Outenique, White River
              </a>
            </li>
            <li className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-brand-yellow/10 flex items-center justify-center shrink-0">
                <Phone size={14} className="text-brand-yellow" />
              </div>
              <a href="tel:+27795157458" className="text-primary-foreground/60 no-underline hover:text-brand-yellow transition-colors text-sm">
                +27 79 515 7458
              </a>
            </li>
            <li className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-brand-yellow/10 flex items-center justify-center shrink-0">
                <Mail size={14} className="text-brand-yellow" />
              </div>
              <a href="mailto:info@gabekilepro.co.za" className="text-primary-foreground/60 no-underline hover:text-brand-yellow transition-colors text-sm break-all">
                info@gabekilepro.co.za
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>

    {/* Bottom */}
    <div className="border-t border-primary-foreground/5 text-center py-4 px-4">
      <p className="text-primary-foreground/40 text-xs mb-0.5">Company Reg: 2018/497520/07 | VAT: 4690305273</p>
      <p className="text-primary-foreground/30 text-xs">© {new Date().getFullYear()} Gabekile Projects (Pty) Ltd. All Rights Reserved.</p>
    </div>
  </footer>
);

export default Footer;
