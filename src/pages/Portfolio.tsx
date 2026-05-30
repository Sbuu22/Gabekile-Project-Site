import { useState, useMemo, useCallback, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Search, ChevronLeft, ChevronRight, Calendar, MapPin, ArrowUpRight, Maximize2, X } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";

//General Building Projects
import portfolioRenovation from "@/assets/portfolio-renovation.jpg";
import portfolioRenovation2 from "@/assets/portfolio-renovation-2.jpg";
import portfolioRenovation3 from "@/assets/portfolio-renovation-3.jpg";


//Parliamentary Village Projects
import portfolioParliament from "@/assets/Parliamentary/Parliament1.jpg";
import portfolioParliament2 from "@/assets/Parliamentary/Parliament2.jpg";


//Mapulaneng Hospital Projects
import portfolioHospital from "@/assets/Mapulaneng/Mapulaneng1.jpg";
import portfolioHospital2 from "@/assets/Mapulaneng/Mapulaneng2.jpg";
import portfolioHospital3 from "@/assets/Mapulaneng/Mapulaneng3.jpg";
import portfolioHospital4 from "@/assets/Mapulaneng/Mapulaneng4.jpg";


//Mbatsane-Residence Projects
import portfolioMbatsane from "@/assets/Mbatsane/Mbatsane1.jpg";
import portfolioMbatsane2 from "@/assets/Mbatsane/Mbatsane2.jpg";
import portfolioMbatsane3 from "@/assets/Mbatsane/Mbatsane3.jpg";
import portfolioMbatsane4 from "@/assets/Mbatsane/Mbatsane4.jpg";


//Nyambi-Residence Projects
import portfolioNyambi from "@/assets/Nyambi/Nyambi1.jpg";
import portfolioNyambi2 from "@/assets/Nyambi/Nyambi2.jpg";
import portfolioNyambi3 from "@/assets/Nyambi/Nyambi3.jpg";
import portfolioNyambi4 from "@/assets/Nyambi/Nyambi4.jpg";
import portfolioNyambi5 from "@/assets/Nyambi/Nyambi5.jpg";


//Tanziania Residential Projects
import portfolioResidential10 from "@/assets/Tanzania/Tanzania1.jpg";
import portfolioResidential11 from "@/assets/Tanzania/Tanzania2.jpg";
import portfolioResidential12 from "@/assets/Tanzania/Tanzania3.jpg";
import portfolioResidential13 from "@/assets/Tanzania/Tanzania4.jpg";
import portfolioResidential14 from "@/assets/Tanzania/Tanzania5.jpg";
import portfolioResidential15 from "@/assets/Tanzania/Tanzania6.jpg";


//Masher Residence Projects
import portfolioMasher from "@/assets/Masher/Masher1.jpg";
import portfolioMasher1 from "@/assets/Masher/Masher2.jpg";
import portfolioMasher2 from "@/assets/Masher/Masher3.jpg";
import portfolioMasher3 from "@/assets/Masher/Masher4.jpg";
import portfolioMasher4 from "@/assets/Masher/Masher5.jpg";
import portfolioMasher5 from "@/assets/Masher/Masher6.jpg";
import portfolioMasher6 from "@/assets/Masher/Masher7.jpg"; 


//JMA Steel Projects
import portfolioSteel from "@/assets/JMA/JMA1.jpg";
import portfolioSteel2 from "@/assets/JMA/JMA2.jpg";
import portfolioSteel3 from "@/assets/JMA/JMA3.jpg";
import portfolioSteel4 from "@/assets/JMA/JMA4.jpg";
import portfolioSteel5 from "@/assets/JMA/JMA5.jpg";
import portfolioSteel6 from "@/assets/JMA/JMA6.jpg";
import portfolioSteel7 from "@/assets/JMA/JMA7.jpg";
import portfolioSteel8 from "@/assets/JMA/JMA8.jpg";
import portfolioSteel9 from "@/assets/JMA/JMA9.jpg";
import portfolioSteel10 from "@/assets/JMA/JMA10.jpg";
import portfolioSteel11 from "@/assets/JMA/JMA11.jpg";


//McCain Foods Projects
import portfolioFactory from "@/assets/Mcain/Mcain1.jpg";
import portfolioFactory2 from "@/assets/Mcain/Mcain2.jpg";
import portfolioFactory3 from "@/assets/Mcain/Mcain3.jpg";
import portfolioFactory4 from "@/assets/Mcain/Mcain4.jpg";
import portfolioFactory5 from "@/assets/Mcain/Mcain5.jpg";
import portfolioFactory6 from "@/assets/Mcain/Mcain6.jpg";


//import portfolioBRT
import portfolioBrt from "@/assets/portfolio-brt.jpg";
import portfolioBrt2 from "@/assets/portfolio-brt-2.jpg";
import portfolioBrt3 from "@/assets/portfolio-brt-3.jpg";


//kamau Residence
import portfolioKamau from "@/assets/Kamau/Kamau1.jpg";
import portfolioKamau2 from "@/assets/Kamau/Kamau2.jpg";
import portfolioKamau3 from "@/assets/Kamau/Kamau3.jpg";
import portfolioKamau4 from "@/assets/Kamau/Kamau4.jpg";
import portfolioKamau5 from "@/assets/Kamau/Kamau5.jpg";
import portfolioKamau6 from "@/assets/Kamau/Kamau6.jpg";
import portfolioKamau7 from "@/assets/Kamau/Kamau7.jpg";


//Zenzele Guest House
import portfolioGuesthouse from "@/assets/Zenzele/Zenzele1.jpg";
import portfolioGuesthouse2 from "@/assets/Zenzele/Zenzele2.mp4";


//heroIMG
import heroImg from "@/assets/hero-construction.jpg";


type MediaItem = string | { src: string; type?: "image" | "video"; poster?: string };

type Project = {
  id: string;
  title: string;
  sector: string;
  timeline: string;
  description: string;
  categories: string[];
  images: MediaItem[];
  color: string;
};

const projects: Project[] = [
  { id: "mgt-reno", title: "MGT Headquarter Renovation", sector: "General Building", timeline: "Mar 2023 – Dec 2024", description: "This comprehensive project involved the renovation and extension of the MGT headquarters. Key deliverables included structural refurbishments, high-quality interior and exterior finishes, and intricate site coordination to ensure minimal disruption to ongoing operations.", categories: ["general"], images: [portfolioRenovation, portfolioRenovation2, portfolioRenovation3], color: "from-amber-600 to-orange-800" },
  { id: "mpumalanga-pv", title: "Mpumalanga Parliamentary Village", sector: "Civil Engineering", timeline: "Jan 2024 – Current", description: "Our role involves works supervision for the Mpumalanga parliamentary village. This includes overseeing all civil and general building works, ensuring strict adherence to the project schedule, quality control standards, and regulatory compliance.", categories: ["civil", "infrastructure"], images: [portfolioParliament, portfolioParliament2], color: "from-blue-600 to-blue-900" },
  { id: "mapulaneng-hospital", title: "New Mapulaneng Hospital Supervision", sector: "General Building", timeline: "Sep 2022 – Current", description: "We are providing crucial supervision services for the construction of the New Mapulaneng Hospital. Our responsibilities cover coordination between various contractors, rigorous quality control checks at every stage.", categories: ["general"], images: [portfolioHospital, portfolioHospital2, portfolioHospital3, portfolioHospital4], color: "from-emerald-600 to-emerald-900" },
  { id: "tanzania-res", title: "Tanzania Residential Projects", sector: "Residential / General Building", timeline: "Jan 2021 – Dec 2023", description: "A series of residential project management and construction works carried out across various sites in Tanzania. Our scope covered the entire lifecycle, from initial planning and procurement through structural construction.", categories: ["general", "residential"], images: [portfolioResidential10, portfolioResidential11, portfolioResidential12, portfolioResidential13, portfolioResidential14, portfolioResidential15], color: "from-teal-600 to-teal-900" },
  { id: "jma-steel", title: "JMA Structural Steel Works", sector: "Mechanical", timeline: "Feb 2025 – Jun 2025", description: "Execution of structural steel fabrication and installation works for key JMA industrial projects. This involved detailed engineering, precision fabrication off-site, and safe, efficient erection on-site.", categories: ["mechanical"], images: [portfolioSteel, portfolioSteel2, portfolioSteel3,portfolioSteel4,portfolioSteel5,portfolioSteel6,portfolioSteel7,portfolioSteel8,portfolioSteel9,portfolioSteel10,portfolioSteel11], color: "from-slate-600 to-slate-900" },
  { id: "mccain-foods", title: "McCain Foods Works Supervision", sector: "Electrical", timeline: "Jul 2025 – Current", description: "Provision of works supervision services, specializing in electrical and shutdown construction works for McCain Foods (South Africa). Focus on managing high-risk shutdown logistics and safety.", categories: ["electrical", "infrastructure"], images: [portfolioFactory, portfolioFactory2, portfolioFactory3,portfolioFactory4,portfolioFactory5,portfolioFactory6], color: "from-red-600 to-red-900" },
  { id: "nyambi-residence", title: "Nyambi Residence", sector: "Residential / General Building", timeline: "Feb 2019 – Jun 2020", description: "Complete construction of a private luxury residence. We handled the entire project, from pouring the foundation and managing all sub-contractors to ensuring final finishes and client handover.", categories: ["residential", "general"], images: [portfolioNyambi, portfolioNyambi2, portfolioNyambi3, portfolioNyambi4, portfolioNyambi5], color: "from-violet-600 to-violet-900" },
  { id: "mbatsane-residence", title: "Mbatsane Residence", sector: "Residential / General Building", timeline: "Feb 2021 – Apr 2022", description: "A significant residential renovation and extension project. The focus included structural upgrades, aesthetic modernization and seamless integration of the new extension.", categories: ["residential", "general"], images: [portfolioMbatsane, portfolioMbatsane3, portfolioMbatsane2, portfolioMbatsane4], color: "from-cyan-600 to-cyan-900" },
  { id: "brt-wonderboom", title: "BRT Wonderboom Supervision", sector: "Civil / Infrastructure", timeline: "Apr 2021 – Aug 2022", description: "Supervision and quality assurance for the Bus Rapid Transit (BRT) infrastructure works at the Wonderboom station, monitoring civil works and site compliance.", categories: ["civil", "infrastructure"], images: [portfolioBrt, portfolioBrt2, portfolioBrt3], color: "from-indigo-600 to-indigo-900" },
  { id: "zenzele-guest-house", title: "Zenzele Guest House", sector: "Infrastructure", timeline: "Planning Stage", description: "Currently in the planning and tender stage, this project involves the construction and development of a hospitality facility designed to serve the regional tourism market.", categories: ["general", "infrastructure"], images: [portfolioGuesthouse, { src: portfolioGuesthouse2, type: "video" }], color: "from-yellow-600 to-yellow-900" },
  { id: "kamau-residence", title: "Kamau Residence", sector: "Residential / General Building", timeline: "Planning Stage", description: "A proposed high-end residential project currently in the planning phase, involving comprehensive design and preliminary civil works.", categories: ["residential"], images: [portfolioKamau, portfolioKamau2, portfolioKamau3, portfolioKamau4, portfolioKamau5, portfolioKamau6], color: "from-pink-600 to-pink-900" },
  { id: "masher-residence", title: "Masher Residence", sector: "Residential / General Building", timeline: "Planning Stage", description: "A luxury residential development entering the planning stage. Scope includes full construction management, integrating civil and general building expertise.", categories: ["residential"], images: [portfolioMasher, portfolioMasher1, portfolioMasher2, portfolioMasher3, portfolioMasher4, portfolioMasher5], color: "from-rose-600 to-rose-900" },
];

const filters = [
  { key: "all", label: "All Sectors" },
  { key: "civil", label: "Civil Engineering" },
  { key: "general", label: "General Building" },
  { key: "mechanical", label: "Mechanical" },
  { key: "electrical", label: "Electrical" },
  { key: "residential", label: "Residential" },
  { key: "infrastructure", label: "Infrastructure" },
];

const getMediaSrc = (item: MediaItem) => (typeof item === "string" ? item : item.src);
const isVideoItem = (item: MediaItem) =>
  (typeof item === "object" && item.type === "video") || getMediaSrc(item).toLowerCase().endsWith(".mp4");

const ImageGallery = ({ images, title }: { images: MediaItem[]; title: string }) => {
  const [current, setCurrent] = useState(0);
  const currentItem = images[current];
  const src = getMediaSrc(currentItem);
  const isVideo = isVideoItem(currentItem);

  return (
    <div className="relative h-full w-full">
      <AnimatePresence mode="wait">
        {isVideo ? (
          <motion.video
            key={current}
            src={src}
            autoPlay
            muted
            loop
            playsInline
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full object-cover absolute inset-0"
          />
        ) : (
          <motion.img
            key={current}
            src={src}
            alt={`${title} - Image ${current + 1}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full object-cover absolute inset-0"
            loading="lazy"
            width={800}
            height={600}
          />
        )}
      </AnimatePresence>
      {images.length > 1 && (
        <>
          <button
            onClick={(e) => { e.stopPropagation(); setCurrent((c) => (c - 1 + images.length) % images.length); }}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-brand-dark/70 text-primary-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-brand-dark cursor-pointer z-10"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); setCurrent((c) => (c + 1) % images.length); }}
            className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-brand-dark/70 text-primary-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-brand-dark cursor-pointer z-10"
          >
            <ChevronRight size={16} />
          </button>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
            {images.map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => { e.stopPropagation(); setCurrent(idx); }}
                className={`w-2 h-2 rounded-full transition-all cursor-pointer ${idx === current ? "bg-brand-yellow w-4" : "bg-primary-foreground/50"}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

const GalleryImage = ({ img, idx, title, className = "", masonry = false, onExpand }: {
  img: MediaItem; idx: number; title: string; className?: string; masonry?: boolean; onExpand: () => void;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const src = getMediaSrc(img);
  const isVideo = isVideoItem(img);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: idx * 0.1, duration: 0.5 }}
      className={`relative overflow-hidden rounded-xl group cursor-pointer ${className}`}
      onClick={onExpand}
    >
      {isVideo ? (
        <video
          src={src}
          muted
          loop
          playsInline
          autoPlay
          className={`w-full ${masonry ? "h-auto" : "h-full"} object-cover transition-transform duration-700 group-hover:scale-105`}
        />
      ) : (
        <img
          src={src}
          alt={`${title} - Image ${idx + 1}`}
          className={`w-full ${masonry ? "h-auto" : "h-full"} object-cover transition-transform duration-700 group-hover:scale-105`}
          loading="lazy"
        />
      )}
      <div className="absolute inset-0 bg-brand-dark/0 group-hover:bg-brand-dark/30 transition-colors duration-300" />
      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="w-9 h-9 rounded-full bg-brand-dark/60 backdrop-blur-sm flex items-center justify-center text-primary-foreground">
          <Maximize2 size={16} />
        </div>
      </div>
      <div className="absolute bottom-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <span className="bg-brand-dark/60 backdrop-blur-sm text-primary-foreground/80 text-xs px-2.5 py-1 rounded-full">
          {idx + 1}
        </span>
      </div>
    </motion.div>
  );
};

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState(0);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesFilter = activeFilter === "all" || p.categories.includes(activeFilter);
      const text = `${p.title} ${p.sector} ${p.timeline} ${p.description} ${p.categories.join(" ")}`.toLowerCase();
      const matchesSearch = !search || text.includes(search.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, search]);

  const openModal = useCallback((project: Project) => {
    setSelectedProject(project);
    document.body.style.overflow = "hidden";
  }, []);

  const closeModal = useCallback(() => {
    setSelectedProject(null);
    setLightboxOpen(false);
    document.body.style.overflow = "";
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightboxOpen) setLightboxOpen(false);
        else closeModal();
      }
      if (lightboxOpen && e.key === "ArrowRight") setLightboxIdx((i) => (i + 1) % selectedProject.images.length);
      if (lightboxOpen && e.key === "ArrowLeft") setLightboxIdx((i) => (i - 1 + selectedProject.images.length) % selectedProject.images.length);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [selectedProject, closeModal, lightboxOpen]);

  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-16 sm:py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImg} alt="Construction portfolio" className="w-full h-full object-cover" width={1920} height={1080} />
          <div className="absolute inset-0 bg-brand-dark/85" />
          <div className="absolute inset-0 blueprint-grid" />
        </div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary-foreground mb-3 font-montserrat"
          >
            Comprehensive Project Portfolio
          </motion.h1>
          <p className="text-primary-foreground/70 mb-4 max-w-xl mx-auto text-sm sm:text-base">
            From foundational civil works to advanced mechanical installations, explore our diverse track record of successful projects.
          </p>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "80px" }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="h-[3px] bg-gradient-to-r from-brand-yellow to-brand-accent mx-auto"
          />
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-brand-dark">
        <div className="container mx-auto px-4">
          {/* Featured Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl mb-10 relative overflow-hidden h-[350px] cursor-pointer group"
            onClick={() => openModal(projects[0])}
          >
            <ImageGallery images={projects[0].images} title={projects[0].title} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-end p-8 md:p-10 z-[5]">
              <span className="self-start bg-brand-accent text-primary-foreground px-2.5 py-1 rounded text-xs font-bold tracking-[1px] mb-2">FEATURED PROJECT</span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-primary-foreground mb-1 font-montserrat">{projects[0].title}</h2>
              <p className="text-primary-foreground/80 max-w-[600px] mb-1 text-sm">{projects[0].sector} · {projects[0].timeline}</p>
              <p className="text-primary-foreground/70 max-w-[600px] mb-4 line-clamp-2">{projects[0].description}</p>
              <span className="self-start bg-brand-yellow text-brand-dark px-5 py-2.5 rounded-full font-bold group-hover:bg-primary-foreground transition-colors">
                View Full Details →
              </span>
            </div>
          </motion.div>

          {/* Controls */}
          <div className="flex flex-col items-center gap-5 mb-10">
            <div className="relative max-w-[400px] w-full">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
              <input
                type="text"
                placeholder="Search projects..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg border-2 border-primary-foreground/20 bg-brand-dark text-primary-foreground placeholder:text-muted focus:border-brand-accent focus:outline-none transition-colors"
              />
            </div>
            <div className="flex flex-wrap justify-center gap-1.5">
              {filters.map((f) => (
                <button
                  key={f.key}
                  onClick={() => setActiveFilter(f.key)}
                  className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all cursor-pointer border-2 ${
                    activeFilter === f.key
                      ? "bg-brand-accent border-brand-accent text-primary-foreground shadow-lg"
                      : "bg-background/10 border-primary-foreground/20 text-primary-foreground/70 hover:border-brand-accent hover:text-brand-accent"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Grid */}
          <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            <AnimatePresence>
              {filtered.map((project) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="relative overflow-hidden rounded-2xl cursor-pointer group h-[280px]"
                  onClick={() => openModal(project)}
                >
                  <ImageGallery images={project.images} title={project.title} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-5 z-[5]">
                    <span className="text-brand-yellow text-xs font-bold tracking-wider mb-1">{project.sector}</span>
                    <h3 className="text-primary-foreground font-semibold text-lg border-b-2 border-brand-accent pb-1 group-hover:border-primary-foreground transition-colors font-montserrat">
                      {project.title}
                    </h3>
                    <p className="text-primary-foreground/60 text-xs mt-1">{project.timeline}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <p className="text-center text-muted py-20 text-lg">No projects found matching your criteria.</p>
          )}
        </div>
      </section>

      {/* Immersive project detail overlay */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] bg-brand-dark overflow-y-auto"
          >
            {/* Cinematic hero banner - first image or video as full-bleed */}
            <div className="relative h-[50vh] sm:h-[60vh] overflow-hidden">
              {isVideoItem(selectedProject.images[0]) ? (
                <motion.video
                  src={getMediaSrc(selectedProject.images[0])}
                  autoPlay
                  muted
                  loop
                  playsInline
                  initial={{ scale: 1.1 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  className="w-full h-full object-cover"
                />
              ) : (
                <motion.img
                  src={getMediaSrc(selectedProject.images[0])}
                  alt={selectedProject.title}
                  initial={{ scale: 1.1 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  className="w-full h-full object-cover"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/40 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/60 to-transparent" />

              {/* Floating back button */}
              <motion.button
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                onClick={closeModal}
                className="absolute top-6 left-6 z-50 flex items-center gap-2 bg-brand-dark/60 backdrop-blur-md text-primary-foreground/90 hover:text-brand-yellow px-4 py-2.5 rounded-full transition-all cursor-pointer border border-primary-foreground/10 hover:border-brand-yellow/30"
              >
                <ChevronLeft size={18} />
                <span className="text-sm font-medium">Portfolio</span>
              </motion.button>

              {/* Hero title overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 md:p-14">
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                >
                  <span className="inline-block bg-brand-accent/90 text-primary-foreground px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-4">
                    {selectedProject.sector}
                  </span>
                  <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-primary-foreground font-montserrat uppercase leading-[1.1] max-w-[800px]">
                    {selectedProject.title}
                  </h2>
                </motion.div>
              </div>

              {/* Decorative accent line */}
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-brand-yellow via-brand-accent to-transparent"
              />
            </div>

            {/* Content section */}
            <div className="max-w-[1300px] mx-auto px-4 sm:px-8 py-10 md:py-14">
              {/* Info bar */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex flex-wrap items-center gap-6 mb-10 pb-8 border-b border-primary-foreground/10"
              >
                <div className="flex items-center gap-2 text-primary-foreground/60">
                  <Calendar size={16} className="text-brand-yellow" />
                  <span className="text-sm">{selectedProject.timeline}</span>
                </div>
                <div className="flex items-center gap-2 text-primary-foreground/60">
                  <MapPin size={16} className="text-brand-yellow" />
                  <span className="text-sm">{selectedProject.sector}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-brand-yellow animate-pulse" />
                  <span className="text-brand-yellow/80 text-sm font-medium">
                    {selectedProject.timeline.includes("Current") ? "Active" : selectedProject.timeline.includes("Planning") ? "Planning" : "Completed"}
                  </span>
                </div>
              </motion.div>

              {/* Split: description + stats */}
              <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 mb-14">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="lg:w-[60%]"
                >
                  <h3 className="text-brand-yellow text-sm font-bold tracking-widest uppercase mb-4">Project Overview</h3>
                  <p className="text-primary-foreground/80 leading-[1.8] text-base md:text-lg">
                    {selectedProject.description}
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="lg:w-[40%]"
                >
                  <div className="bg-primary-foreground/5 border border-primary-foreground/10 rounded-2xl p-6 space-y-5 backdrop-blur-sm">
                    <div>
                      <span className="text-primary-foreground/40 text-xs uppercase tracking-widest">Category</span>
                      <p className="text-primary-foreground font-semibold mt-1">{selectedProject.sector}</p>
                    </div>
                    <div className="h-px bg-primary-foreground/10" />
                    <div>
                      <span className="text-primary-foreground/40 text-xs uppercase tracking-widest">Timeline</span>
                      <p className="text-primary-foreground font-semibold mt-1">{selectedProject.timeline}</p>
                    </div>
                    <div className="h-px bg-primary-foreground/10" />
                    <div>
                      <span className="text-primary-foreground/40 text-xs uppercase tracking-widest">Tags</span>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {selectedProject.categories.map((cat) => (
                          <span key={cat} className="bg-brand-accent/15 text-brand-accent text-xs font-semibold px-3 py-1 rounded-full capitalize">
                            {cat}
                          </span>
                        ))}
                      </div>
                    </div>
                    <Link
                      to="/contact"
                      onClick={closeModal}
                      className="mt-2 w-full bg-brand-yellow text-brand-dark px-6 py-3 rounded-xl font-bold no-underline hover:shadow-[0_0_30px_rgba(255,179,0,0.3)] hover:scale-[1.02] transition-all inline-flex items-center justify-center gap-2 group"
                    >
                      Enquire About This Project
                      <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </Link>
                  </div>
                </motion.div>
              </div>

              {/* Masonry-style gallery for all images */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                <h3 className="text-brand-yellow text-sm font-bold tracking-widest uppercase mb-6">Project Gallery</h3>

                {selectedProject.images.length <= 3 ? (
                  /* Clean grid for 3 or fewer */
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedProject.images.map((img, idx) => (
                      <GalleryImage
                        key={idx}
                        img={img}
                        idx={idx}
                        title={selectedProject.title}
                        className={idx === 0 ? "md:col-span-2 h-[300px] md:h-[450px]" : "h-[250px] md:h-[320px]"}
                        onExpand={() => { setLightboxIdx(idx); setLightboxOpen(true); }}
                      />
                    ))}
                  </div>
                ) : selectedProject.images.length <= 5 ? (
                  /* Bento grid for 4-5 images */
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px] md:auto-rows-[250px]">
                    {selectedProject.images.map((img, idx) => (
                      <GalleryImage
                        key={idx}
                        img={img}
                        idx={idx}
                        title={selectedProject.title}
                        className={
                          idx === 0 ? "col-span-2 row-span-2" :
                          idx === 1 ? "col-span-2 md:col-span-1" :
                          ""
                        }
                        onExpand={() => { setLightboxIdx(idx); setLightboxOpen(true); }}
                      />
                    ))}
                  </div>
                ) : (
                  /* Masonry-style for 6+ images */
                  <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
                    {selectedProject.images.map((img, idx) => (
                      <GalleryImage
                        key={idx}
                        img={img}
                        idx={idx}
                        title={selectedProject.title}
                        className="break-inside-avoid"
                        masonry
                        onExpand={() => { setLightboxIdx(idx); setLightboxOpen(true); }}
                      />
                    ))}
                  </div>
                )}

                {/* Image counter */}
                <div className="flex items-center justify-center gap-3 mt-8">
                  <div className="h-px flex-1 max-w-[80px] bg-primary-foreground/10" />
                  <span className="text-primary-foreground/40 text-sm">
                    {selectedProject.images.length} {selectedProject.images.length === 1 ? "image" : "images"}
                  </span>
                  <div className="h-px flex-1 max-w-[80px] bg-primary-foreground/10" />
                </div>
              </motion.div>
            </div>

            {/* Lightbox */}
            <AnimatePresence>
              {lightboxOpen && selectedProject && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-[2000] bg-black/95 flex items-center justify-center"
                  onClick={() => setLightboxOpen(false)}
                >
                  <button
                    onClick={() => setLightboxOpen(false)}
                    className="absolute top-6 right-6 text-primary-foreground/70 hover:text-primary-foreground transition-colors cursor-pointer z-10"
                  >
                    <X size={28} />
                  </button>

                  <button
                    onClick={(e) => { e.stopPropagation(); setLightboxIdx((i) => (i - 1 + selectedProject.images.length) % selectedProject.images.length); }}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-primary-foreground/10 backdrop-blur text-primary-foreground flex items-center justify-center hover:bg-primary-foreground/20 cursor-pointer z-10"
                  >
                    <ChevronLeft size={24} />
                  </button>

                  {isVideoItem(selectedProject.images[lightboxIdx]) ? (
                    <motion.video
                      key={lightboxIdx}
                      src={getMediaSrc(selectedProject.images[lightboxIdx])}
                      autoPlay
                      muted
                      loop
                      playsInline
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.3 }}
                      className="max-w-[90vw] max-h-[85vh] object-contain rounded-lg"
                      onClick={(e) => e.stopPropagation()}
                    />
                  ) : (
                    <motion.img
                      key={lightboxIdx}
                      src={getMediaSrc(selectedProject.images[lightboxIdx])}
                      alt=""
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.3 }}
                      className="max-w-[90vw] max-h-[85vh] object-contain rounded-lg"
                      onClick={(e) => e.stopPropagation()}
                    />
                  )}

                  <button
                    onClick={(e) => { e.stopPropagation(); setLightboxIdx((i) => (i + 1) % selectedProject.images.length); }}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-primary-foreground/10 backdrop-blur text-primary-foreground flex items-center justify-center hover:bg-primary-foreground/20 cursor-pointer z-10"
                  >
                    <ChevronRight size={24} />
                  </button>

                  {/* Thumbnail strip */}
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2" onClick={(e) => e.stopPropagation()}>
                    {selectedProject.images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setLightboxIdx(idx)}
                        className={`w-14 h-10 rounded-md overflow-hidden border-2 transition-all cursor-pointer ${idx === lightboxIdx ? "border-brand-yellow scale-110" : "border-transparent opacity-50 hover:opacity-80"}`}
                      >
                        {isVideoItem(img) ? (
                          <video src={getMediaSrc(img)} muted loop playsInline autoPlay className="w-full h-full object-cover" />
                        ) : (
                          <img src={getMediaSrc(img)} alt="" className="w-full h-full object-cover" loading="lazy" width={140} height={80} />
                        )}
                      </button>
                    ))}
                  </div>

                  <div className="absolute top-6 left-1/2 -translate-x-1/2 text-primary-foreground/50 text-sm">
                    {lightboxIdx + 1} / {selectedProject.images.length}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
};

export default Portfolio;
