import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Building, Calendar, Heart, Wrench, Leaf, ChevronRight } from "lucide-react";
import Layout from "@/components/Layout";

import aboutTeam from "@/assets/about-team.jpg";
import heroImg from "@/assets/hero-construction.jpg";
import svcEnv from "@/assets/service-environmental.jpg";
import KN from "@/assets/service-project-management.jpg";
import cibdCertificate from "@/assets/certificate/CIDB 2026.pdf";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6 },
  }),
} as const;

const whyChooseUs = [
  "Our dedicated management team brings extensive experience across diverse projects.",
  "We maintain the highest levels of professional conduct and ethical standards.",
  "Our commitment to safety and quality ensures reliable project delivery.",
  "We possess the resources and flexibility to execute projects in various geographic locations.",
  "We prioritize responsible risk management within established industry guidelines.",
  "We offer a comprehensive range of technical and specialized construction services.",
];

const values = ["INTEGRITY", "COMMUNITY IMPACT", "SUSTAINABILITY", "EXCELLENCE", "ACCOUNTABILITY", "INNOVATION"];

const sheqItems = [
  { icon: Heart, title: "QUALITY", desc: "Top Management is committed to establish, sustain and increase client satisfaction by continuously improving Quality Management Systems." },
  { icon: Wrench, title: "HEALTH & SAFETY", desc: "It is the objective of Gabekile Projects to provide a working environment conducive to Occupational Health and Safety." },
  { icon: Leaf, title: "ENVIRONMENTAL", desc: "We are committed to the protection and preservation of the environment by minimising environmental impacts from our activities." },
];

const About = () => (
  <Layout>
    {/* Hero with real image */}
    <section className="relative py-16 sm:py-20 lg:py-24 overflow-hidden">
      <div className="absolute inset-0">
        <img src={aboutTeam} alt="Gabekile Projects team" className="w-full h-full object-cover" width={1200} height={600} loading="eager" decoding="async" fetchPriority="high" />
        <div className="absolute inset-0 bg-brand-dark/85" />
        <div className="absolute inset-0 blueprint-grid" />
      </div>
      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 bg-brand-accent/10 border border-brand-accent/20 rounded-full px-4 py-1.5 mb-4"
        >
          <span className="w-2 h-2 rounded-full bg-brand-accent" />
          <span className="text-brand-accent text-xs sm:text-sm font-medium">WHO WE ARE</span>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary-foreground mb-3 font-montserrat"
        >
          About Us
        </motion.h1>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "80px" }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="h-[3px] bg-gradient-to-r from-brand-yellow to-brand-accent mx-auto mb-3"
        />
        <p className="text-primary-foreground/60 max-w-[800px] mx-auto text-sm sm:text-base">
          Your trusted partner in civil engineering, construction, and sustainable development across Southern Africa.
        </p>
      </div>
    </section>

    {/* CEO Message */}
    <section className="py-14 sm:py-20 bg-brand-dark relative overflow-hidden">
      <div className="absolute inset-0 bg-primary-foreground/5" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-[850px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="bg-primary-foreground/5 backdrop-blur-sm rounded-2xl p-6 sm:p-10 border border-primary-foreground/10 shadow-lg hover:shadow-xl transition-shadow duration-500"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
              className="text-brand-yellow text-5xl sm:text-7xl font-serif leading-none block mb-4 inline-block"
            >
              "
            </motion.span>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.7, ease: "easeOut" }}
              className="text-base sm:text-lg md:text-xl italic text-primary-foreground/80 leading-relaxed mb-6 sm:mb-8"
            >
              Our commitment goes beyond construction; it's about engineering trust and sustainable value. We are proud to lead a team that constantly pushes the boundaries of excellence to deliver enduring success for our clients.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7, duration: 0.6, ease: "easeOut" }}
              className="flex items-center justify-center gap-3"
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.9, duration: 0.5, ease: "easeOut" }}
                className="w-12 h-12 rounded-full bg-brand-accent/20 flex items-center justify-center text-brand-accent font-bold font-montserrat"
              >
                K
              </motion.div>
              <div className="text-left">
                <p className="font-bold text-brand-accent text-sm sm:text-base">Mr. Keith Mbatsane</p>
                <p className="text-primary-foreground/40 text-xs sm:text-sm">Chief Executive Officer</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>

    {/* Why Choose Us */}
    <section className="py-14 sm:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="mb-6 sm:mb-8">
          <p className="text-brand-accent text-xs sm:text-sm font-bold tracking-[2px] uppercase mb-2">WHY US</p>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground font-montserrat">
            Why Gabekile Projects is your first choice construction partner
          </h2>
        </div>
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-10">
          <div className="flex-1">
            <ul className="space-y-0">
              {whyChooseUs.map((item, i) => (
                <motion.li
                  key={i}
                  custom={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  className="flex items-start gap-3 py-3.5 border-b border-border/50 last:border-0"
                >
                  <div className="w-6 h-6 rounded-md bg-brand-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                    <ChevronRight size={14} className="text-brand-accent" />
                  </div>
                  <span className="text-muted text-sm sm:text-base">{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          <div className="flex-1">
            <div className="bg-brand-dark rounded-2xl shadow-xl p-5 sm:p-6 flex justify-around gap-5 border border-primary-foreground/5">
              <div className="text-center">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-brand-accent/10 flex items-center justify-center mx-auto mb-2">
                  <Building size={24} className="text-brand-accent" />
                </div>
                <h4 className="text-2xl sm:text-3xl font-extrabold text-primary-foreground/80 font-montserrat">100+</h4>
                <p className="text-primary-foreground/50 text-[10px] sm:text-xs">Successful Projects</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-brand-accent/10 flex items-center justify-center mx-auto mb-2">
                  <Calendar size={24} className="text-brand-accent" />
                </div>
                <h4 className="text-2xl sm:text-3xl font-extrabold text-primary-foreground/80 font-montserrat">2018</h4>
                <p className="text-primary-foreground/50 text-[10px] sm:text-xs">Serving Clients Since</p>
              </div>
            </div>
            <div className="mt-6 text-center">
              <a
                href={cibdCertificate}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-accent px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-brand-yellow transition-all"
              >
                Preview / Download CIDB Certificate
                <ChevronRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* History — with real image */}
    <section className="py-14 sm:py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 items-center">
          <div className="flex-1 w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="rounded-2xl overflow-hidden shadow-xl h-[200px] sm:h-[300px] relative"
            >
              <img src={heroImg} alt="Gabekile Projects construction history" className="w-full h-full object-cover" loading="lazy" width={1920} height={1080} />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/50 to-transparent" />
            </motion.div>
          </div>
          <div className="flex-1">
            <p className="text-brand-accent text-xs sm:text-sm font-bold tracking-[2px] uppercase mb-2">OUR STORY</p>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-4 font-montserrat">Our History</h2>
            <blockquote className="text-base sm:text-lg italic text-foreground/80 border-l-4 border-brand-accent pl-4 sm:pl-5 my-4 sm:my-6 bg-brand-accent/5 py-3 rounded-r-lg">
              "Building is more than just construction; it's about laying the foundation for future generations."
              <strong className="block mt-2 text-xs sm:text-sm not-italic text-brand-accent">— Keith Mbatsane, CEO</strong>
            </blockquote>
            <p className="text-muted mb-4 text-sm sm:text-base">
              Gabekile Projects was founded in 2018 in White River by Mr. Keith Mbatsane, a seasoned Civil and Structural Engineer. From the outset, our vision was clear: to create a construction and engineering firm known for reliability, quality, and a commitment to community development.
            </p>
            <p className="text-muted text-sm sm:text-base">
              Starting with a strong foundation in general building, we quickly expanded into civil, electrical, mechanical engineering, and project management. Today, Gabekile Projects continues to grow, adapting to market challenges while maintaining our core values.
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* Vision & Mission — with real image */}
    <section className="py-14 sm:py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row-reverse gap-8 lg:gap-10 items-center">
          <div className="flex-1 w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="rounded-2xl overflow-hidden shadow-xl h-[200px] sm:h-[300px] relative"
            >
              <img src={svcEnv} alt="Sustainable construction vision" className="w-full h-full object-cover" loading="lazy" width={800} height={600} />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 to-transparent" />
            </motion.div>
          </div>
          <div className="flex-1">
            <p className="text-brand-accent text-xs sm:text-sm font-bold tracking-[2px] uppercase mb-2">OUR DIRECTION</p>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-4 font-montserrat">Our Vision</h2>
            <p className="text-brand-dark italic text-base sm:text-lg mb-4">"Leaving a lasting legacy through our buildings."</p>
            <p className="text-muted mb-4 text-sm sm:text-base">
              Our vision is to be the leading civil engineering and construction partner in our focus regions. We strive to be "a pleasure to do business with" by delivering quality, technically sound solutions in a professional manner.
            </p>
            <h3 className="text-lg sm:text-xl font-bold text-foreground mt-6 sm:mt-8 mb-3 font-montserrat">Our Mission</h3>
            <p className="text-muted text-sm sm:text-base">
              To provide exceptional construction, civil engineering and project management services that exceed client expectations, while promoting sustainable practices, innovation and community development.
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* Sustainability & Values */}
    <section className="py-14 sm:py-20 bg-brand-dark">
      <div className="max-w-[1200px] w-[92%] sm:w-[90%] mx-auto">
        <div className="bg-primary-foreground/5 backdrop-blur-sm flex flex-col lg:flex-row shadow-2xl overflow-hidden rounded-2xl border border-primary-foreground/10">
          <div className="lg:flex-[0_0_40%] relative overflow-hidden min-h-[240px] sm:min-h-[320px]">
            <img src={KN} alt="Sustainability" className="w-full h-full object-center object-cover absolute inset-0" loading="lazy" width={800} height={600} />
            <div className="absolute inset-0 bg-brand-dark/50" />
          </div>
          <div className="flex-1 p-6 sm:p-8 lg:p-10">
            <p className="text-brand-accent text-xs font-bold tracking-[2px] uppercase mb-1">OUR COMMITMENT</p>
            <h2 className="text-xl sm:text-2xl font-bold text-primary-foreground mb-4 sm:mb-6 font-montserrat">SUSTAINABILITY</h2>
            <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 lg:gap-10">
              <p className="flex-1 text-primary-foreground/60 leading-relaxed border-l-[3px] border-brand-accent/30 pl-4 text-sm sm:text-base">
                Our commitment to excellence, community, and sustainability is the foundation of our work. These principles define how we deliver every Gabekile project.
              </p>
              <div className="flex-1">
                <ul className="space-y-0">
                  {values.map((v) => (
                    <li key={v} className="py-2.5 border-b border-primary-foreground/10 pl-4 relative text-primary-foreground/80 font-medium tracking-wide text-sm sm:text-base last:border-0">
                      <span className="absolute left-0 text-brand-accent">—</span>
                      {v}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* SHEQ */}
    <section className="py-14 sm:py-20 bg-card text-center">
      <div className="container mx-auto px-4">
        <p className="text-brand-accent text-xs sm:text-sm font-bold tracking-[2px] uppercase mb-2">STANDARDS</p>
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2 font-montserrat">SHEQ</h2>
        <p className="text-muted text-sm sm:text-base max-w-[600px] mx-auto mb-8 sm:mb-12">Safety, Health, Environment and Quality — the pillars of our operations.</p>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6">
          {sheqItems.map((item, i) => (
            <motion.div
              key={item.title}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="group bg-background rounded-2xl shadow-sm border border-border/50 p-6 sm:p-8 hover:shadow-lg hover:border-brand-accent/20 transition-all"
            >
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-brand-accent/10 flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:bg-brand-accent/20 transition-colors">
                <item.icon size={28} className="text-brand-accent sm:w-8 sm:h-8" strokeWidth={1.5} />
              </div>
              <h3 className="font-bold text-foreground text-lg sm:text-xl mb-2 sm:mb-3 font-montserrat">{item.title}</h3>
              <div className="w-8 h-[2px] bg-brand-accent mx-auto mb-4 sm:mb-5 group-hover:w-12 transition-all" />
              <p className="text-muted text-xs sm:text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Partner Banner with image background */}
    <section className="relative py-14 sm:py-20 overflow-hidden">
      <div className="absolute inset-0">
        <img src={aboutTeam} alt="Construction team" className="w-full h-full object-cover" loading="lazy" width={1200} height={600} />
        <div className="absolute inset-0 bg-brand-dark/85" />
      </div>
      <div className="container mx-auto px-4 relative z-[2] flex flex-col sm:flex-row justify-between items-center gap-6 sm:gap-8 text-center sm:text-left">
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-primary-foreground/80 uppercase leading-snug sm:max-w-[60%] font-montserrat">
          Partner with us to experience excellence, reliability, & a commitment to a sustainable tomorrow.
        </h2>
        <Link
          to="/contact"
          className="group bg-brand-accent text-primary-foreground px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg font-bold no-underline hover:shadow-lg hover:shadow-brand-accent/25 transition-all inline-flex items-center gap-2 uppercase text-sm sm:text-base shrink-0"
        >
          Contact Us
          <ChevronRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </section>
  </Layout>
);

export default About;
