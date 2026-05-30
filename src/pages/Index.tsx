import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, type Easing } from "framer-motion";
import {
  Hammer, Route, Zap, Cog, ClipboardCheck, Leaf,
  Lightbulb, Compass, Calculator, FileSignature, Truck,
  HardHat, Wrench, PaintBucket, CheckSquare, Handshake,
  Phone, Mail, Award, ChevronRight,
  Shield, Target, Users, TrendingUp, Briefcase, HeartHandshake, Headphones, DollarSign, Layers,
} from "lucide-react";
import Layout from "@/components/Layout";

import heroImg from "@/assets/hero-construction.jpg";
import svcCivil from "@/assets/service-civil-engineering.jpg";
import svcPM from "@/assets/service-project-management.jpg";
import aboutTeam from "@/assets/ChatGPT Image Jan 5, 2026, 05_57_06 PM.png";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as Easing },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const services = [
  { icon: Hammer, label: "General Building" },
  { icon: Route, label: "Civil Engineering" },
  { icon: Zap, label: "Electrical Engineering" },
  { icon: Cog, label: "Mechanical Engineering" },
  { icon: ClipboardCheck, label: "Project Management" },
  { icon: Leaf, label: "Environmental & Sustainability" },
];

const features = [
  { icon: Layers, title: "Integrated Multi-Disciplinary Service", desc: "Offering seamless coordination across Civil, Building, Electrical and Mechanical disciplines." },
  { icon: Target, title: "Proven Project Management Expertise", desc: "Robust control over scope, schedule and budget, ensuring on-time delivery." },
  { icon: Shield, title: "Strong Commitment to Safety & Quality", desc: "Strict adherence to local and international protocols and regulations." },
  { icon: Briefcase, title: "Deep Technical Experience", desc: "Decades of collective experience offering innovative technical solutions." },
  { icon: TrendingUp, title: "Comprehensive Portfolio", desc: "Diverse and impressive portfolio across general construction and infrastructure." },
  { icon: Leaf, title: "Sustainable & Future-Proof Solutions", desc: "Methods and materials that contribute to environmental sustainability." },
  { icon: DollarSign, title: "Cost-Effective Value Engineering", desc: "Perfect balance between excellent service, high-grade materials and competitive pricing." },
  { icon: HeartHandshake, title: "Collaborative Client Approach", desc: "Transparent and collaborative work throughout the project lifecycle." },
  { icon: Headphones, title: "Responsive Customer Support", desc: "A dedicated project manager for every client providing prompt feedback." },
];

const steps3 = [
  { num: "01", title: "Define Your Vision", desc: "Share your vision with us, and we'll provide expert advice along with a comprehensive estimate." },
  { num: "02", title: "We Design & Plan", desc: "We collaborate closely with you to create a customized plan that perfectly fits your goals." },
  { num: "03", title: "We Construct & Complete", desc: "Our skilled team brings the plan to life with quality craftsmanship and precision." },
];

const steps10Left = [
  { icon: Lightbulb, title: "1. Concept & Feasibility", desc: "Detailed review of needs and site surveys for a cost-effective solution." },
  { icon: Compass, title: "2. Multi-Disciplinary Design", desc: "Integrated Civil, Structural, Mechanical, and Electrical designs." },
  { icon: Calculator, title: "3. Costing & Budget Review", desc: "Detailed budget alignment with specifications and requirements." },
  { icon: FileSignature, title: "4. Contract Finalisation", desc: "Contractual agreement and dedicated Project Manager assignment." },
  { icon: Truck, title: "5. Procurement & Logistics", desc: "Material sourcing and subcontractor vetting with quality control." },
];

const steps10Right = [
  { icon: HardHat, title: "6. Civil & Structural Erection", desc: "Execution of civil works under stringent safety protocols." },
  { icon: Wrench, title: "7. MEP Systems Installation", desc: "Installation of Mechanical, Electrical and Plumbing systems." },
  { icon: PaintBucket, title: "8. Finishing & Close-Out", desc: "Final finishes, painting, cladding and detailing." },
  { icon: CheckSquare, title: "9. Quality Assurance & Commissioning", desc: "Thorough testing and commissioning of all systems." },
  { icon: Handshake, title: "10. Client Handover & Training", desc: "Formal handover with documentation, warranties and training." },
];

const team = [
  { name: "Mr. Keith Mbatsane", role: "Founder & CEO", desc: "Visionary leader and qualified civil/structural engineer with a passion for sustainable development.", phone: "+27795157458", email: "Keith.mbats@gmail.com" },
  { name: "Mr. Alex Grobler", role: "Operations Director", desc: "Expert in operations and construction management, dedicated to technical precision and innovation.", phone: "+27794912858", email: "alexgrobler74@gmail.com" },
];

const affiliations = [
  { name: "Companies & Intellectual Property Commission", detail: "Reg No: 2018/497520/07", image: new URL("../assets/affiliations/cipc.jpeg", import.meta.url).href, alt: "CIPC logo" },
  { name: "Central Supplier Database", detail: "MAAA0765334", image: new URL("../assets/affiliations/csd.png", import.meta.url).href, alt: "CSD logo" },
  { name: "First National Bank", detail: "62283633425", image: new URL("../assets/affiliations/fnb.png", import.meta.url).href, alt: "FNB logo" },
  { name: "Compensation Fund", detail: "990001408602", image: new URL("../assets/affiliations/compensation-fund.png", import.meta.url).href, alt: "Compensation Fund logo" },
  { name: "National Home Builders Registration Council", detail: "4000060607", image: new URL("../assets/affiliations/nhbrc.png", import.meta.url).href, alt: "NHBRC logo" },
  { name: "South African Revenue Service", detail: "VAT: 4690305273", image: new URL("../assets/affiliations/sars.jpeg", import.meta.url).href, alt: "SARS logo" },
  { name: "Construction Industry Development Board", detail: "PE 6CE, 6GB, 4ME", image: new URL("../assets/affiliations/cibd.png", import.meta.url).href, alt: "CIDB logo" },
];

const CountUp = ({ target, suffix = "" }: { target: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  return (
    <motion.span
      onViewportEnter={() => {
        let start = 0;
        const duration = 2000;
        const step = target / (duration / 16);
        const timer = setInterval(() => {
          start += step;
          if (start >= target) { setCount(target); clearInterval(timer); }
          else setCount(Math.floor(start));
        }, 16);
      }}
    >
      {count}{suffix}
    </motion.span>
  );
};

const Index = () => (
  <Layout>
    {/* Hero with real construction image */}
    <section className="relative overflow-hidden min-h-[70vh] lg:min-h-[85vh] flex items-center">
      {/* Background image */}
      <div className="absolute inset-0">
        <img src={heroImg} alt="Construction site at golden hour with cranes" className="w-full h-full object-cover" width={1920} height={1080} loading="eager" decoding="async" fetchPriority="high" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/95 via-brand-dark/80 to-brand-dark/50" />
        <div className="absolute inset-0 blueprint-grid" />
      </div>

      {/* Animated dust particles */}
      <div className="absolute bottom-10 left-[10%] w-3 h-3 rounded-full bg-brand-yellow/30 animate-dust" />
      <div className="absolute bottom-20 left-[30%] w-2 h-2 rounded-full bg-brand-accent/20 animate-dust" style={{ animationDelay: "1s" }} />
      <div className="absolute bottom-5 right-[20%] w-4 h-4 rounded-full bg-brand-yellow/20 animate-dust" style={{ animationDelay: "2s" }} />

      <div className="container mx-auto px-4 relative z-10 py-16 sm:py-20">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          <div className="flex-[2] min-w-0 w-full">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-brand-yellow/10 border border-brand-yellow/20 rounded-full px-4 py-1.5 mb-5"
            >
              <span className="w-2 h-2 rounded-full bg-brand-yellow animate-pulse" />
              <span className="text-brand-yellow text-xs sm:text-sm font-medium">Proudly Black-Owned Since 2018</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.2rem] font-extrabold text-primary-foreground leading-tight mb-4 font-montserrat max-w-3xl"
            >
              Building resilient infrastructure that transforms communities.
            </motion.h1>

            {/* Animated measure line */}
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "120px" }}
              transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
              className="h-[3px] bg-gradient-to-r from-brand-yellow to-brand-accent mb-5"
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-primary-foreground/80 max-w-xl mb-6 text-base sm:text-lg"
            >
              Gabekile Projects delivers high-quality general building, civil, mechanical, electrical engineering and professional project management across Southern Africa.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex gap-3 sm:gap-4 flex-wrap"
            >
              <Link to="/contact" className="group bg-brand-yellow text-brand-dark px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg font-bold no-underline hover:shadow-lg hover:shadow-brand-yellow/25 transition-all inline-flex items-center gap-2 text-sm sm:text-base">
                Get a Quote
                <ChevronRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </motion.div>

            {/* CIDB Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mt-6"
            >
              <div className="bg-brand-dark/60 backdrop-blur-sm rounded-xl shadow-lg p-3 sm:p-4 flex items-center gap-3 max-w-[520px] border border-brand-yellow/10">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-brand-yellow to-brand-accent flex items-center justify-center font-extrabold text-brand-dark text-[10px] sm:text-xs shrink-0">
                  CIDB
                </div>
                <div className="min-w-0">
                  <div className="text-primary-foreground/80 text-xs sm:text-sm font-semibold">CIDB Grades</div>
                  <div className="text-primary-foreground/50 text-[10px] sm:text-xs whitespace-normal leading-snug">PE 6CE, 6GB, 4ME, 4SQ — General building, Civil, Mechanical, Electrical & Project Management</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Quick Facts Card */}
          <motion.aside
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="bg-card text-foreground p-4 sm:p-5 rounded-xl shadow-xl border-t-4 border-brand-yellow w-full lg:flex-1 lg:min-w-[280px] lg:max-w-sm"
          >
            <h3 className="font-montserrat font-bold text-base sm:text-lg mb-1">Quick Facts</h3>
            <p className="text-muted text-xs sm:text-sm mb-3">Founded 2018 — Reg: 2018/497520/07</p>
            <div className="flex flex-col gap-2.5">
              {[
                { label: "Head Office", value: "White River, 1200" },
                { label: "Phone", value: "+27 79 515 7458" },
                { label: "Email", value: "info@gabekilepro.co.za" },
              ].map((item) => (
                <div key={item.label} className="flex justify-between text-xs sm:text-sm gap-2 py-1 border-b border-border/50 last:border-0">
                  <small className="text-muted shrink-0">{item.label}</small>
                  <span className="font-medium text-right truncate">{item.value}</span>
                </div>
              ))}
            </div>
          </motion.aside>
        </div>
      </div>
    </section>

    {/* Facts Bar */}
    <section className="bg-gradient-to-r from-brand-dark via-brand-dark to-brand-dark py-6 border-y border-brand-yellow/10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-center">
          {[
            { value: "6GB/6CE", label: "CIDB Grading", isStatic: true },
            { value: 6, label: "Years Experience", suffix: "+" },
            { value: 100, label: "Projects Completed", suffix: "+" },
            { value: 85, label: "Local Sourcing", suffix: "%" },
          ].map((fact) => (
            <div key={fact.label} className="py-2">
              <div className="text-brand-yellow text-2xl sm:text-3xl md:text-4xl font-extrabold leading-none font-montserrat">
                {fact.isStatic ? fact.value as string : <CountUp target={fact.value as number} suffix={fact.suffix} />}
              </div>
              <div className="text-primary-foreground/60 font-medium mt-1.5 text-xs sm:text-sm tracking-wide">{fact.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Who We Are — with team photo */}
    <section className="py-12 sm:py-16 lg:py-24 bg-brand-dark relative overflow-hidden">
      <div className="absolute inset-0 bg-black/40 z-[1]" />
      <div className="container mx-auto px-4 relative z-[2]">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-10 mb-12 lg:mb-16">
          <div className="flex-1 w-full lg:max-w-[50%] lg:pr-10">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-brand-accent text-xs sm:text-sm font-bold tracking-[3px] uppercase mb-3"
            >
              ABOUT THE COMPANY
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary-foreground mb-4 sm:mb-6 font-montserrat"
            >
              WHO WE ARE
            </motion.h2>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "80px" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="h-[3px] bg-gradient-to-r from-brand-yellow to-brand-accent mb-5"
            />
            <p className="text-primary-foreground/80 mb-6 sm:mb-8 leading-relaxed text-sm sm:text-base">
              Gabekile Projects has successfully transitioned into a powerful, multi-disciplinary construction firm. We offer fully integrated solutions across General Building, Civil, Electrical and Mechanical engineering disciplines, anchored by robust Project Management oversight.
            </p>
            <Link to="/about" className="group border-2 border-brand-yellow text-brand-yellow px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg font-bold no-underline hover:bg-brand-yellow hover:text-brand-dark transition-all inline-flex items-center gap-2 text-sm sm:text-base">
              LEARN MORE
              <ChevronRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
          <div className="flex-1 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative rounded-2xl overflow-hidden shadow-2xl shadow-brand-yellow/10 max-w-md w-full"
            >
              <img src={aboutTeam} alt="Gabekile Projects construction team" className="w-full h-[260px] sm:h-[320px] object-cover" loading="lazy" width={1200} height={600} />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-primary-foreground font-bold font-montserrat text-sm">Gabekile Projects</p>
                <p className="text-primary-foreground/60 text-xs">Building excellence across Southern Africa</p>
              </div>
            </motion.div>
          </div>
        </div>

        <hr className="border-primary-foreground/10 mb-8 sm:mb-10" />

        {/* Services Grid — animated icons */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 lg:gap-8 max-w-[1100px] mx-auto text-center"
        >
          {services.map((svc, i) => (
            <motion.div
              key={svc.label}
              custom={i}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className="group relative p-3 sm:p-4 rounded-xl cursor-default"
            >
              {/* Glow ring on hover */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-brand-yellow/0 via-brand-accent/0 to-brand-yellow/0 group-hover:from-brand-yellow/10 group-hover:via-brand-accent/5 group-hover:to-brand-yellow/10 transition-all duration-500" />

              <motion.div
                whileHover={{ rotate: [0, -8, 8, -4, 0], scale: 1.08 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="relative w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-3 sm:mb-4"
              >
                {/* Animated gradient ring */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-brand-yellow via-brand-accent to-brand-yellow opacity-70 group-hover:opacity-100 blur-[2px] group-hover:blur-md transition-all duration-500 animate-pulse" />
                {/* Inner badge */}
                <div className="relative w-full h-full rounded-2xl bg-brand-dark/90 border border-brand-yellow/30 group-hover:border-brand-yellow flex items-center justify-center backdrop-blur-sm shadow-lg shadow-brand-yellow/10 group-hover:shadow-xl group-hover:shadow-brand-yellow/30 transition-all duration-500">
                  <svc.icon size={28} strokeWidth={1.6} className="text-brand-yellow group-hover:text-brand-accent transition-colors duration-500" />
                </div>
                {/* Orbiting dot */}
                <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-brand-accent opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-opacity" />
              </motion.div>

              <p className="relative font-semibold text-primary-foreground text-xs sm:text-sm group-hover:text-brand-yellow transition-colors">
                {svc.label}
              </p>
              {/* Underline reveal */}
              <span className="block mx-auto mt-1.5 h-[2px] w-0 group-hover:w-8 bg-gradient-to-r from-brand-yellow to-brand-accent transition-all duration-500" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>

    {/* We Care */}
    <section className="bg-[hsl(0,0%,5%)] py-12 sm:py-16 lg:py-20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-accent/30 to-transparent" />
      <div className="absolute inset-0 blueprint-grid opacity-50" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="relative pl-4 mb-3">
          <span className="absolute left-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-brand-accent rounded-full" />
          <p className="text-muted text-xs sm:text-sm tracking-[2px] font-medium">LEADING BY EXAMPLE</p>
        </div>
        <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-[80px] font-black text-primary-foreground/20 leading-none mb-4 sm:mb-6 font-montserrat">WE CARE</h2>
        <p className="text-primary-foreground/80 text-sm sm:text-base lg:text-lg max-w-[700px] mb-10 sm:mb-16 leading-relaxed">
          We plan, design, deliver and maintain construction, buildings and wider infrastructure that is integral to people's daily lives.
        </p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {[
            { label: "A focus on social outcomes", icon: Users },
            { label: "Digital innovation", icon: Lightbulb },
            { label: "Climate change", icon: Leaf },
            { label: "Engineering excellence", icon: Compass },
          ].map((area, i) => (
            <motion.div
              key={area.label}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="group text-center"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-2 border-brand-accent/40 flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:border-brand-accent group-hover:bg-brand-accent/10 transition-all">
                <area.icon size={28} className="text-brand-accent/70 group-hover:text-brand-accent transition-colors sm:w-8 sm:h-8" strokeWidth={1.5} />
              </div>
              <p className="text-primary-foreground font-semibold text-sm sm:text-base">{area.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Why Choose Us */}
    <section className="py-12 sm:py-16 lg:py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8 sm:mb-12">
          <p className="text-brand-accent text-xs sm:text-sm font-bold tracking-[2px] uppercase mb-2">OUR STRENGTHS</p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-foreground mb-4 sm:mb-5 font-montserrat">
            Why clients choose to work with us
          </h2>
          <p className="text-muted max-w-[800px] mx-auto text-sm sm:text-base">
            Established on a foundation of integrity and technical excellence, our team is committed to delivering multi-disciplinary construction solutions that consistently exceed expectations.
          </p>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
        >
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              custom={i}
              variants={fadeUp}
              className="group bg-background rounded-xl p-5 sm:p-6 border border-border/50 hover:border-brand-accent/30 hover:shadow-lg hover:shadow-brand-accent/5 transition-all"
            >
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-lg bg-brand-accent/10 flex items-center justify-center shrink-0 group-hover:bg-brand-accent/20 transition-colors">
                  <f.icon size={20} className="text-brand-accent" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-foreground font-semibold text-sm sm:text-base mb-1.5 font-montserrat">{f.title}</h3>
                  <p className="text-muted text-xs sm:text-sm leading-relaxed">{f.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>

    {/* How to Get Started (3 steps) */}
    <section className="py-12 sm:py-16 relative overflow-hidden text-center">
      {/* Background image */}
      <div className="absolute inset-0">
        <img src={svcPM} alt="Project planning" className="w-full h-full object-cover" loading="lazy" width={800} height={600} />
        <div className="absolute inset-0 bg-brand-dark/90" />
      </div>
      <div className="relative z-[2] px-4">
        <p className="text-brand-yellow/60 tracking-[1.5px] text-xs sm:text-sm mb-2 uppercase font-medium">OUR PROCESS</p>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary-foreground mb-3 font-montserrat">How to Get Started</h2>
        <p className="text-primary-foreground/60 max-w-[600px] mx-auto mb-8 sm:mb-12 text-sm sm:text-base">Simple, transparent and efficient—from first contact to project completion</p>

        <div className="flex flex-col md:flex-row justify-center items-center gap-10 md:gap-6 lg:gap-10 relative px-4 max-w-4xl mx-auto">
          <div className="hidden md:block absolute top-[45px] left-[20%] right-[20%] h-[2px] bg-gradient-to-r from-brand-yellow/20 via-brand-yellow/40 to-brand-yellow/20" />

          {steps3.map((step, i) => (
            <motion.div
              key={step.num}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="max-w-[320px] text-center flex-1"
            >
              <div className="w-[70px] h-[70px] sm:w-[90px] sm:h-[90px] bg-gradient-to-br from-brand-yellow to-brand-accent text-brand-dark rounded-full flex items-center justify-center text-xl sm:text-2xl font-bold mx-auto mb-4 sm:mb-5 relative z-[2] shadow-lg shadow-brand-yellow/20">
                {step.num}
              </div>
              <h3 className="text-primary-foreground text-lg sm:text-xl font-bold mb-2 sm:mb-3 font-montserrat">{step.title}</h3>
              <p className="text-primary-foreground/60 leading-relaxed text-sm sm:text-base">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* 10 Step Process */}
    <section className="py-12 sm:py-16 lg:py-20 bg-card">
      <div className="container mx-auto px-4 text-center">
        <p className="text-brand-accent text-xs sm:text-sm font-bold tracking-[2px] uppercase mb-2">SYSTEMATIC APPROACH</p>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-foreground mb-3 font-montserrat">
          Our 10 Step Project Management Process
        </h2>
        <p className="text-muted max-w-[800px] mx-auto mb-8 sm:mb-12 text-sm sm:text-base">
          At Gabekile Projects, our systematic process gives clients confidence from concept to completion.
        </p>

        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start justify-between">
          <div className="flex-1 w-full space-y-3 sm:space-y-4">
            {steps10Left.map((step, i) => (
              <motion.div
                key={step.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="group flex items-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl bg-background border border-border/50 hover:border-brand-accent/30 hover:shadow-md transition-all text-left"
              >
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-brand-accent/10 flex items-center justify-center shrink-0 group-hover:bg-brand-accent/20 transition-colors">
                  <step.icon size={18} className="text-brand-accent sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-medium text-sm sm:text-base mb-0.5 font-montserrat text-foreground">{step.title}</h3>
                  <p className="text-muted text-xs sm:text-sm leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="hidden lg:flex flex-col items-center justify-center flex-[0.4] pt-8">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 100, damping: 15 }}
              className="w-32 h-32 bg-gradient-to-br from-brand-yellow to-brand-accent rounded-full flex items-center justify-center text-brand-dark font-extrabold text-5xl font-montserrat shadow-xl shadow-brand-yellow/20"
            >
              10
            </motion.div>
            <p className="text-muted font-semibold mt-4 text-sm">Steps to Success</p>
          </div>

          <div className="flex-1 w-full space-y-3 sm:space-y-4">
            {steps10Right.map((step, i) => (
              <motion.div
                key={step.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="group flex items-start gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl bg-background border border-border/50 hover:border-brand-yellow/30 hover:shadow-md transition-all text-left"
              >
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-brand-yellow/10 flex items-center justify-center shrink-0 group-hover:bg-brand-yellow/20 transition-colors">
                  <step.icon size={18} className="text-brand-yellow sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-medium text-sm sm:text-base mb-0.5 font-montserrat text-foreground">{step.title}</h3>
                  <p className="text-muted text-xs sm:text-sm leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* Building for 6 years banner + Growth */}
    <section className="relative py-16 sm:py-20 lg:py-24 text-primary-foreground">
      <div className="absolute inset-0">
        <img src={svcCivil} alt="Civil engineering works" className="w-full h-full object-cover" loading="lazy" width={800} height={600} />
        <div className="absolute inset-0 bg-brand-dark/90" />
      </div>
      <div className="relative z-[2] px-4">
        <div className="max-w-[800px] mx-auto text-center mb-14 sm:mb-20">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "120px" }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="h-[3px] bg-gradient-to-r from-brand-yellow to-brand-accent mx-auto mb-5"
          />
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 font-montserrat">We've Been Building For Over 6 Years</h2>
          <p className="text-primary-foreground/70 text-base sm:text-lg font-light mb-8 sm:mb-10">At Gabekile Projects we stay true to our purpose to improve the quality of life in Africa through infrastructure development.</p>
          <Link to="/portfolio" className="group bg-brand-yellow text-brand-dark px-5 sm:px-6 py-2.5 sm:py-3 rounded-lg font-bold no-underline hover:shadow-lg hover:shadow-brand-yellow/25 transition-all inline-flex items-center gap-2 text-sm sm:text-base">
            OUR PROJECTS
            <ChevronRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        <div className="max-w-[900px] mx-auto text-left px-2 sm:px-5 pt-10 sm:pt-12 border-t border-primary-foreground/10">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-center mb-8 sm:mb-10 font-montserrat">Growth & Expansion Plan</h2>
          <div className="relative pl-4 sm:pl-6 border-l-2 border-brand-yellow/20 space-y-6 sm:space-y-8">
            {[
              { term: "Short-term", year: "by 2026", desc: "Expand into 2-3 new African countries, increase project portfolio by 30% and invest in digital transformation.", dotClass: "border-brand-accent bg-brand-accent" },
              { term: "Mid-term", year: "by 2031", desc: "Presence in 5-7 international markets, diversify into sustainable infrastructure.", dotClass: "border-brand-yellow bg-brand-yellow" },
              { term: "Long-term", year: "2028+", desc: "Establish Gabekile Projects as a Tier 1 contractor and a global leader in sustainable infrastructure.", dotClass: "border-brand-accent bg-brand-accent" },
            ].map((plan) => (
              <motion.div
                key={plan.term}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative pl-8 sm:pl-12 group"
              >
                <div className={`absolute left-[-11px] top-1 w-4 h-4 sm:w-5 sm:h-5 rounded-full border-2 ${plan.dotClass} transition-transform group-hover:scale-125`} />
                <h3 className="text-lg sm:text-xl font-semibold mb-1 font-montserrat">
                  {plan.term} <span className="font-light text-xs sm:text-sm opacity-50">({plan.year})</span>
                </h3>
                <p className="text-primary-foreground/60 leading-relaxed text-sm sm:text-base">{plan.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>

    {/* Team */}
    <section className="py-12 sm:py-16 bg-background">
      <div className="container mx-auto px-4 text-center">
        <p className="text-brand-accent text-xs sm:text-sm font-bold tracking-[2px] uppercase mb-2">LEADERSHIP</p>
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3 font-montserrat">Meet Our Team</h2>
        <p className="text-muted max-w-lg mx-auto mb-8 sm:mb-10 text-sm sm:text-base">
          Our experienced professionals lead Gabekile Projects with a commitment to quality, innovation and excellence.
        </p>

        <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 max-w-[700px] mx-auto">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="group bg-card rounded-2xl shadow-lg p-5 sm:p-6 text-center hover:shadow-xl transition-all border border-border/50"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-brand-dark flex items-center justify-center mx-auto mb-3 sm:mb-4 border-2 border-brand-yellow/30 group-hover:border-brand-yellow transition-colors">
                <Users size={32} className="text-brand-yellow sm:w-10 sm:h-10" strokeWidth={1.5} />
              </div>
              <h3 className="font-bold text-base sm:text-lg font-montserrat">{member.name}</h3>
              <p className="text-brand-yellow font-semibold text-xs sm:text-sm mb-2">{member.role}</p>
              <p className="text-muted text-xs sm:text-sm mb-3 sm:mb-4">{member.desc}</p>
              <div className="flex justify-center gap-3">
                <a href={`tel:${member.phone}`} className="w-9 h-9 rounded-full bg-muted/10 flex items-center justify-center text-muted hover:bg-brand-yellow/10 hover:text-brand-yellow transition-all">
                  <Phone size={16} />
                </a>
                <a href={`mailto:${member.email}`} className="w-9 h-9 rounded-full bg-muted/10 flex items-center justify-center text-muted hover:bg-brand-yellow/10 hover:text-brand-yellow transition-all">
                  <Mail size={16} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Affiliations */}
    <section className="py-12 sm:py-16 bg-card overflow-hidden border-t border-border/50">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-8 sm:mb-10 font-montserrat">Our Affiliation Bodies</h2>
        <div className="overflow-hidden">
          <div className="affiliations-scroller flex items-center gap-8 sm:gap-12 lg:gap-16 w-max">
            {[...affiliations, ...affiliations].map((aff, i) => (
              <div key={i} className="text-center min-w-[140px] sm:min-w-[180px] group">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl overflow-hidden mx-auto mb-3 border border-border/20 bg-white/90 shadow-sm p-2">
                    <img src={aff.image} alt={aff.alt} className="w-full h-full object-contain" loading="lazy" width={96} height={96} />
                  </div>
                <div className="font-semibold text-foreground text-[10px] sm:text-xs leading-tight">{aff.name}</div>
                <small className="text-muted text-[10px] sm:text-xs">{aff.detail}</small>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  </Layout>
);

export default Index;
