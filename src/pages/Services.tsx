import { motion, type Easing } from "framer-motion";
import { Hammer, Route, Zap, Cog, ClipboardCheck, Leaf, ChevronRight, ArrowUpRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";

import svcGeneral from "@/assets/service-general-building.jpg";
import svcCivil from "@/assets/service-civil-engineering.jpg";
import svcElectrical from "@/assets/service-electrical.jpg";
import svcMechanical from "@/assets/service-mechanical.jpg";
import svcPM from "@/assets/service-project-management.jpg";
import svcEnv from "@/assets/service-environmental.jpg";
import heroImg from "@/assets/hero-construction.jpg";

const easeOut: Easing = [0.25, 0.46, 0.45, 0.94];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOut } },
};

const servicesList = [
  { icon: Hammer, title: "General Building", tag: "01 / Construction", desc: "We specialize in expert construction and maintenance across all sectors, including residential, commercial, and industrial buildings. Our projects are delivered with guaranteed quality, adherence to the highest safety standards, and strict compliance with local regulations.", img: svcGeneral, highlights: ["Residential", "Commercial", "Industrial"] },
  { icon: Route, title: "Civil Engineering", tag: "02 / Infrastructure", desc: "Our civil engineering division focuses on critical infrastructure development. This includes the construction of robust roads, bridges, complex stormwater drainage systems, and reliable water reticulation projects that serve communities and industry.", img: svcCivil, highlights: ["Roads & Bridges", "Drainage", "Water Reticulation"] },
  { icon: Zap, title: "Electrical Engineering", tag: "03 / Power", desc: "We offer professional services for electrical installations, comprehensive maintenance, and modern, energy-efficient solutions. We cater to complex industrial environments and large-scale commercial projects.", img: svcElectrical, highlights: ["Installations", "Maintenance", "Energy Efficiency"] },
  { icon: Cog, title: "Mechanical Engineering", tag: "04 / Plant & Equipment", desc: "Our capabilities include high-quality fabrication services, precision machinery installation, and ongoing mechanical maintenance. We support diverse industries by ensuring their plant and equipment operate efficiently.", img: svcMechanical, highlights: ["Fabrication", "Installation", "Maintenance"] },
  { icon: ClipboardCheck, title: "Project Management", tag: "05 / Delivery", desc: "We offer complete project planning, coordination, and site supervision. Our systematic approach ensures projects are delivered on time, within budget, and to the client's exact specifications.", img: svcPM, highlights: ["Planning", "Coordination", "Supervision"] },
  { icon: Leaf, title: "Environmental & Sustainability", tag: "06 / Future", desc: "Sustainability is central to our operations. We integrate eco-friendly practices into every project, minimizing environmental impact and championing community-based initiatives.", img: svcEnv, highlights: ["Eco-Friendly", "Community", "Low Impact"] },
];

const Services = () => (
  <Layout>
    {/* Hero with real image */}
    <section className="relative py-16 sm:py-20 lg:py-28 overflow-hidden">
      <div className="absolute inset-0">
        <img src={heroImg} alt="Construction site" className="w-full h-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-brand-dark/85" />
        <div className="absolute inset-0 blueprint-grid" />
      </div>

      {/* Floating dust particles */}
      <div className="absolute bottom-10 left-[15%] w-3 h-3 rounded-full bg-brand-yellow/30 animate-dust" />
      <div className="absolute bottom-24 left-[40%] w-2 h-2 rounded-full bg-brand-accent/30 animate-dust" style={{ animationDelay: "1.2s" }} />
      <div className="absolute bottom-8 right-[20%] w-4 h-4 rounded-full bg-brand-yellow/20 animate-dust" style={{ animationDelay: "2.4s" }} />

      <div className="container mx-auto px-4 max-w-[900px] relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 bg-brand-accent/10 border border-brand-accent/20 rounded-full px-4 py-1.5 mb-4 backdrop-blur-sm"
        >
          <Sparkles size={12} className="text-brand-accent animate-pulse" />
          <span className="text-brand-accent text-xs sm:text-sm font-medium tracking-wider">OUR EXPERTISE</span>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4 sm:mb-5 font-montserrat"
        >
          Comprehensive Construction &{" "}
          <span className="text-brand-yellow relative inline-block">
            Engineering
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.8, duration: 0.7, ease: easeOut }}
              className="absolute -bottom-1 left-0 w-full h-[3px] bg-brand-accent origin-left"
            />
          </span>{" "}
          Services
        </motion.h1>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100px" }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="h-[3px] bg-gradient-to-r from-brand-yellow to-brand-accent mx-auto mb-4"
        />
        <p className="text-primary-foreground/60 leading-relaxed mb-3 sm:mb-4 text-sm sm:text-base max-w-[700px] mx-auto">
          At Gabekile Projects, we provide tailored solutions across civil, mechanical, and electrical engineering, coupled with rigorous project management and a commitment to sustainability.
        </p>
        <p className="italic font-medium text-primary-foreground/80 text-sm sm:text-base">
          No matter the job, our culture of safety, reliability and quality always comes first.
        </p>
      </div>
    </section>

    {/* Services with real images */}
    <section className="py-12 sm:py-16 lg:py-24 bg-card relative overflow-hidden">
      {/* Subtle decorative gradient blobs */}
      <div className="absolute -top-32 -left-20 w-96 h-96 rounded-full bg-brand-yellow/5 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-20 w-96 h-96 rounded-full bg-brand-accent/5 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <p className="text-brand-accent text-xs sm:text-sm font-bold tracking-[3px] uppercase mb-2">WHAT WE DO</p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground font-montserrat">
            EMPOWERED TO DELIVER <span className="text-brand-accent">SINCE 2018</span>
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: easeOut }}
            className="h-[3px] bg-gradient-to-r from-brand-yellow to-brand-accent mx-auto mt-4"
          />
        </motion.div>

        <div className="space-y-8 sm:space-y-12 lg:space-y-16">
          {servicesList.map((svc, i) => {
            const isReversed = i % 2 !== 0;
            return (
              <motion.div
                key={svc.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeUp}
                className={`group relative flex flex-col md:flex-row ${isReversed ? "md:flex-row-reverse" : ""} items-center gap-6 sm:gap-8 lg:gap-12 bg-background rounded-2xl shadow-sm border border-border/50 p-5 sm:p-8 md:p-10 hover:shadow-2xl hover:shadow-brand-accent/10 hover:border-brand-accent/30 hover:-translate-y-1 transition-all duration-500`}
              >
                {/* Tag number — corner accent */}
                <div className={`absolute top-4 ${isReversed ? "left-4" : "right-4"} text-[10px] sm:text-xs font-mono font-semibold text-muted/60 tracking-wider opacity-0 group-hover:opacity-100 transition-opacity`}>
                  {svc.tag}
                </div>

                {/* Real image */}
                <div className="w-full md:flex-1 relative overflow-hidden rounded-xl min-h-[220px] sm:min-h-[280px] md:min-h-[320px] shadow-lg">
                  <img
                    src={svc.img}
                    alt={svc.title}
                    className="w-full h-full object-cover absolute inset-0 construction-card-img"
                    loading="lazy"
                    width={800}
                    height={600}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/70 via-brand-dark/20 to-transparent" />
                  {/* Animated shimmer on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-brand-yellow/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

                  {/* Icon badge with glow */}
                  <motion.div
                    whileHover={{ rotate: 12, scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="absolute top-4 left-4 w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-brand-dark/80 backdrop-blur-md flex items-center justify-center shadow-lg shadow-brand-yellow/20 ring-1 ring-brand-yellow/30"
                  >
                    <svc.icon size={22} className="text-brand-yellow" strokeWidth={1.5} />
                  </motion.div>

                  {/* Bottom title overlay on hover */}
                  <div className="absolute bottom-4 left-4 right-4 translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                    <span className="inline-flex items-center gap-1.5 bg-brand-yellow text-brand-dark px-2.5 py-1 rounded-md text-[10px] sm:text-xs font-bold uppercase tracking-wider">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-dark animate-pulse" />
                      Available
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="w-full md:flex-1">
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground mb-3 sm:mb-4 font-montserrat border-l-[4px] border-brand-accent pl-3 sm:pl-4 group-hover:border-brand-yellow transition-colors">
                    {svc.title}
                  </h3>
                  <p className="text-muted leading-relaxed text-sm sm:text-base mb-5">{svc.desc}</p>

                  {/* Highlight chips */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {svc.highlights.map((h) => (
                      <span
                        key={h}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-yellow/10 border border-brand-yellow/20 text-[11px] sm:text-xs font-semibold text-foreground/80 hover:bg-brand-yellow/20 hover:border-brand-yellow/40 transition-colors"
                      >
                        <span className="w-1 h-1 rounded-full bg-brand-accent" />
                        {h}
                      </span>
                    ))}
                  </div>

                  {/* Inline CTA */}
                  <Link
                    to="/contact"
                    className="group/cta inline-flex items-center gap-1.5 text-sm font-semibold text-brand-accent hover:text-brand-yellow transition-colors"
                  >
                    Enquire about this service
                    <ArrowUpRight size={16} className="group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-14 sm:mt-20"
        >
          <p className="text-muted text-sm sm:text-base mb-5">Ready to bring your project to life?</p>
          <Link
            to="/contact"
            className="group relative bg-brand-yellow text-brand-dark px-7 sm:px-9 py-3.5 sm:py-4 rounded-lg font-bold no-underline hover:shadow-2xl hover:shadow-brand-yellow/40 hover:-translate-y-0.5 transition-all inline-flex items-center gap-2 text-sm sm:text-base overflow-hidden"
          >
            <span className="relative z-10">Discuss Your Project</span>
            <ChevronRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform" />
            <span className="absolute inset-0 bg-gradient-to-r from-brand-yellow via-brand-accent to-brand-yellow bg-[length:200%_100%] opacity-0 group-hover:opacity-100 animate-shimmer" />
          </Link>
        </motion.div>
      </div>
    </section>
  </Layout>
);

export default Services;
