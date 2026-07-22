"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ArrowDown,
  ExternalLink,
  Code2,
  Database,
  Brain,
  Server,
  Sparkles,
  Send,
  ArrowUpRight,
  Layers,
  Cpu,
  Globe,
  GitBranch,
  Zap,
  Box,
  Download,
  Image as ImageIcon,
  Undo2,
  BookOpen,
  Calendar,
  Clock,
  GraduationCap,
} from "lucide-react";

const Hero3D = dynamic(() => import("@/components/Hero3D"), { ssr: false });
const ProjectCube = dynamic(() => import("@/components/ProjectCube"), {
  ssr: false,
});
const Skills3D = dynamic(() => import("@/components/Skills3D"), { ssr: false });
const ThemeToggle = dynamic(() => import("@/components/ThemeToggle"), {
  ssr: false,
});
const CustomCursor = dynamic(() => import("@/components/CustomCursor"), {
  ssr: false,
});
const MobileNav = dynamic(() => import("@/components/MobileNav"), {
  ssr: false,
});
const ScrollProgress = dynamic(() => import("@/components/ScrollProgress"), {
  ssr: false,
});
const PageLoader = dynamic(() => import("@/components/PageLoader"), {
  ssr: false,
});

const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "3D" },
  { id: "education", label: "Education" },
  { id: "blog", label: "Blog" },
  { id: "contact", label: "Contact" },
];

// Switch to folder nav only on genuinely small screens
const MOBILE_BREAKPOINT = 1024;

const Navbar = () => {
  const [active,   setActive]   = useState("home");
  const [isNarrow, setIsNarrow] = useState(false);
  const [mounted,  setMounted]  = useState(false);

  useEffect(() => {
    setMounted(true);
    const checkWidth = () => setIsNarrow(window.innerWidth < MOBILE_BREAKPOINT);
    checkWidth();
    window.addEventListener("resize", checkWidth);
    return () => window.removeEventListener("resize", checkWidth);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const sections = NAV.map((n) => document.getElementById(n.id));
      const y = window.scrollY + window.innerHeight / 3;
      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i] && sections[i].offsetTop <= y) {
          setActive(NAV[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!mounted || isNarrow) return null;

  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.3 }}
      className="fixed top-4 md:top-6 left-1/2 -translate-x-1/2 z-50 glass-strong rounded-full px-2 py-2"
    >
      <ul className="flex items-center gap-1 text-xs md:text-sm">
        <li className="px-3 md:px-4 font-bold tracking-tight text-cyan-400 hidden sm:block">
          JK
        </li>
        {NAV.map((n) => (
          <li key={n.id}>
            <a
              href={`#${n.id}`}
              data-hover
              className={`relative px-3 md:px-4 py-2 rounded-full transition-all ${
                active === n.id
                  ? "text-cyan-400"
                  : "text-white/60 hover:text-white"
              }`}
            >
              {active === n.id && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-cyan-400/10 border border-cyan-400/30"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10">{n.label}</span>
            </a>
          </li>
        ))}
        <li className="pl-1 pr-1">
          <ThemeToggle />
        </li>
      </ul>
    </motion.nav>
  );
};

// ---------- HERO ----------
const Hero = () => {
  return (
    <section id="home" className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Hero3D />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a0a0a] pointer-events-none z-10" />
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="glass rounded-full px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-cyan-400/90 mb-6 pointer-events-auto"
        >
          <Sparkles className="inline w-3 h-3 mr-2 -mt-0.5" />
          Available for opportunities
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.95] mb-4"
        >
          <span className="block text-white/90">Hi, I'm</span>
          <span className="block gradient-text glow-text">JANIDU</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="text-base md:text-xl text-white/70 max-w-2xl mb-2 font-light"
        >
          <span className="text-purple-400 font-medium">Software Engineer</span>
          <span className="mx-3 text-white/30">|</span>
          <span className="text-cyan-400 font-medium">
            Full-Stack Developer
          </span>
          <span className="mx-3 text-white/30">|</span>
          <span className="text-purple-400 font-medium">AI Engineer</span>
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.9 }}
          className="text-sm md:text-base text-white/40 max-w-xl mb-10"
        >
          Crafting immersive web experiences with MERN, AI, and 3D.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.1 }}
          className="flex gap-3 pointer-events-auto"
        >
          <a
            href="#projects"
            data-hover
            className="group relative px-6 py-3 rounded-full bg-cyan-400 text-black font-semibold text-sm overflow-hidden transition-all hover:scale-105"
            style={{ boxShadow: "0 0 30px rgba(0,245,255,0.5)" }}
          >
            <span className="relative z-10 flex items-center gap-2">
              View Projects{" "}
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </a>
          <a
            href="#contact"
            data-hover
            className="px-6 py-3 rounded-full glass border border-white/15 text-white text-sm font-semibold hover:border-cyan-400/50 transition-all"
          >
            Contact Me
          </a>
          <a
            href="/Janidu-Kalhara-CV.pdf"
            download="Janidu-Kalhara-CV.pdf"
            data-hover
            className="group px-6 py-3 rounded-full glass border border-cyan-400/40 text-cyan-300 text-sm font-semibold hover:border-cyan-400 hover:text-cyan-200 transition-all flex items-center gap-2"
          >
            <Download className="w-4 h-4 transition-transform group-hover:translate-y-0.5" />
            Download CV
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-white/40 text-[10px] uppercase tracking-[0.3em]"
      >
        <span>Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
        >
          <ArrowDown className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  );
};

// ---------- SECTION TITLE ----------
const SectionTitle = ({ kicker, title, subtitle }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    className="text-center mb-14 md:mb-20"
  >
    <div className="text-xs uppercase tracking-[0.4em] text-cyan-400/80 mb-3 font-mono">
      {kicker}
    </div>
    <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-4">
      <span className="gradient-text">{title}</span>
    </h2>
    {subtitle && (
      <p className="text-white/50 max-w-xl mx-auto text-sm md:text-base">
        {subtitle}
      </p>
    )}
  </motion.div>
);

// ---------- ABOUT ----------
const About = () => {
  const cardRef = useRef(null);
  const onMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(1200px) rotateX(${-y * 6}deg) rotateY(${x * 8}deg) translateZ(0)`;
  };
  const onLeave = () => {
    if (cardRef.current)
      cardRef.current.style.transform =
        "perspective(1200px) rotateX(0deg) rotateY(0deg)";
  };

  const stats = [
    { v: "12+", l: "Projects Created" },
    { v: "5+", l: "Tech Stacks" },
    { v: "AI", l: "Specialization" },
    { v: "24/7", l: "Curiosity" },
  ];

  return (
    <section id="about" className="relative py-16 md:py-32 px-4 md:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          kicker="01 — About"
          title="Building the Future, One Line at a Time"
          subtitle="B.Sc. (Hons) Computer Science specialized in Software Engineering candidate - obsessed with intelligent, scalable systems."
        />

        <div
          onMouseMove={onMove}
          onMouseLeave={onLeave}
          className="tilt-card glass-strong rounded-3xl p-8 md:p-14 relative overflow-hidden glow-border"
        >
          <div className="shine-overlay" />
          <div className="absolute -top-20 -right-20 w-60 h-60 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

          <div
            ref={cardRef}
            className="relative tilt-card grid md:grid-cols-12 gap-10 items-center"
          >
            {/* Photo */}
            <div className="md:col-span-4 flex justify-center md:justify-start">
              <div className="relative w-56 h-56 md:w-64 md:h-64">
                <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-cyan-400/40 via-blue-500/30 to-purple-500/30 blur-2xl scale-110 animate-pulse-glow" />
                <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-500 opacity-90" />
                <div
                  className="relative w-full h-full rounded-[2rem] overflow-hidden glass-strong"
                  style={{ transform: "translateZ(40px)" }}
                >
                  <img
                    src="/janidu.png"
                    alt="Janidu Kalhara Perera"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/40 via-transparent to-transparent pointer-events-none" />
                </div>
                <div className="absolute -bottom-3 -right-3 glass-strong px-3 py-1.5 rounded-full text-[10px] uppercase tracking-widest text-cyan-400 font-mono border border-cyan-400/40">
                  <span className="w-1.5 h-1.5 inline-block rounded-full bg-emerald-400 mr-2 animate-pulse" />
                  Sri Lanka
                </div>
              </div>
            </div>

            {/* Text */}
            <div className="md:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-cyan-400 font-mono">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                Janidu Kalhara Perera
              </div>
              <h3 className="text-2xl md:text-3xl font-bold leading-tight">
                Creative & results-driven engineer building{" "}
                <span className="gradient-text">intelligent web applications</span>
                .
              </h3>
              <p className="text-white/60 leading-relaxed">
                Specialized in the MERN stack, Laravel, and Python (FastAPI),
                with a focus on integrating Generative AI via the Gemini API to
                build data-driven products. From high-fidelity Figma prototypes
                to secure RESTful APIs and database design across MySQL,
                MongoDB, and PostgreSQL, I deliver software that prioritizes
                performance, security, and a sharp UX.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {[
                  "MERN",
                  "AI/ML",
                  "Laravel",
                  "Python",
                  "Figma",
                  "Agile/Scrum",
                ].map((t) => (
                  <span
                    key={t}
                    className="text-xs px-3 py-1.5 rounded-full glass text-white/70 border border-white/10"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="md:col-span-12 grid grid-cols-2 md:grid-cols-4 gap-3 pt-2">
              {stats.map((s) => (
                <div
                  key={s.l}
                  className="glass rounded-2xl p-5 text-center hover:border-cyan-400/40 transition-all"
                >
                  <div className="text-3xl font-black gradient-text mb-1">
                    {s.v}
                  </div>
                  <div className="text-[10px] uppercase tracking-widest text-white/50">
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ---------- SKILLS ----------
const SKILLS = [
  {
    icon: Code2,
    name: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS","Vue.js", "HTML5"],
    color: "from-cyan-400 to-blue-500",
  },
  {
    icon: Server,
    name: "Backend",
    items: ["Node.js", "Express", "Laravel", "FastAPI"],
    color: "from-purple-400 to-pink-500",
  },
  {
    icon: Database,
    name: "Databases",
    items: ["MongoDB", "MySQL", "PostgreSQL", "Firebase"],
    color: "from-green-400 to-emerald-500",
  },
  {
    icon: Brain,
    name: "AI / ML",
    items: ["Gemini API", "Computer Vision", "Prompt Eng.", "Automation"],
    color: "from-pink-400 to-rose-500",
  },
  {
    icon: Cpu,
    name: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "Java", "C#", "PHP"],
    color: "from-orange-400 to-yellow-500",
  },
  {
    icon: GitBranch,
    name: "DevOps",
    items: ["Git", "GitHub", "GitLab", "Postman"],
    color: "from-indigo-400 to-purple-500",
  },
  {
    icon: Layers,
    name: "Design",
    items: ["Figma", "UI/UX", "Prototyping", "Wireframing"],
    color: "from-teal-400 to-cyan-500",
  },
  {
    icon: Globe,
    name: "Practices",
    items: ["Agile/Scrum", "SDLC", "REST APIs", "SEO"],
    color: "from-violet-400 to-fuchsia-500",
  },
];

const SkillCard = ({ s, i }) => {
  const Icon = s.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: i * 0.05 }}
      whileHover={{ y: -8, scale: 1.02 }}
      data-hover
      className="group relative glass rounded-2xl p-6 hover:border-cyan-400/40 transition-all overflow-hidden"
    >
      <div className="shine-overlay" />
      <div
        className={`absolute -top-8 -right-8 w-32 h-32 bg-gradient-to-br ${s.color} opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-500 rounded-full`}
      />
      <div
        className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${s.color} bg-opacity-20 mb-4 relative`}
      >
        <Icon className="w-6 h-6 text-white" />
      </div>
      <div className="text-lg font-bold mb-3">{s.name}</div>
      <div className="flex flex-wrap gap-1.5">
        {s.items.map((it) => (
          <span
            key={it}
            className="text-[11px] px-2 py-1 rounded-md bg-white/5 text-white/60 border border-white/10"
          >
            {it}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

const Skills = () => (
  <section id="skills" className="relative py-16 md:py-32 px-4 md:px-6">
    <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
    <div className="max-w-6xl mx-auto relative">
      <SectionTitle
        kicker="02 — Skills"
        title="Tech I Build With"
        subtitle="An interactive 3D constellation of my stack. Hover the shapes to energize them."
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-[320px] sm:h-[420px] md:h-[560px] glass-strong rounded-3xl overflow-hidden glow-border mb-10"
      >
        <Skills3D />
        <div className="absolute top-5 left-5 text-[10px] uppercase tracking-[0.3em] text-cyan-400/70 font-mono flex items-center gap-2 pointer-events-none">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          Live · Interactive
        </div>
        <div className="absolute bottom-5 right-5 text-[10px] uppercase tracking-[0.3em] text-white/40 font-mono pointer-events-none hidden md:block">
          Move cursor · Hover shapes
        </div>
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0a0a0a] to-transparent pointer-events-none" />
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
        {SKILLS.map((s, i) => (
          <SkillCard key={s.name} s={s} i={i} />
        ))}
      </div>
    </div>
  </section>
);

// ---------- PROJECTS ----------
const PROJECTS = [
  {
    title: "MediLink AI SaaS",
    tag: "AI \u00b7 SaaS \u00b7 MERN \u00b7 Python \u00b7 Healthcare ",
    desc: "Developed a scalable multi-tenant healthcare platform using MERN and FastAPI for automated prescription digitization powered by Vision AI and NLP technologies. Improved OCR accuracy to 87% while reducing prescription processing time to under 30 seconds. Integrated real-time pharmacy matching and geolocation-based services to enhance operational efficiency and user accessibility across the platform.",
    stack: ["MERN", "AI", "Python", "SaaS", "NLP", "Tailwand CSS"],
    gradient: "from-emerald-500/20 to-teal-500/20",
    accent: "#00ff88",
    icon: "\ud83c\udfe5",
    image: "/medilink.png",
    github: "https://github.com/janidukalhara/medilink.git",
  },

  {
    title: "Nexus J Ecommerce",
    tag: "React \u00b7 PostgreSQL \u00b7 TypeScript \u00b7 Express \u00b7 E-commerce",
    desc: "Developed a scalable enterprise e-commerce platform using React, Express, and PostgreSQL with secure RBAC-based architecture, PCI-compliant payment integration, and real-time order tracking. Optimized backend performance and API efficiency to achieve response times under 300ms while ensuring high reliability, security, and seamless user experience.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    gradient: "from-cyan-500/20 to-blue-500/20",
    accent: "#00f5ff",
    icon: "🛍️",
    image: "/NexusJ.png",
    github: "https://github.com/janidukalhara/Nexus-J-Commerce.git",
  },
  {
    title: "Culinary Assistant",
    tag: "AI \u00b7 Vision \u00b7 Meal Planner",
    desc: "Developed an AI-powered food inventory and recipe recommendation platform using React.js, Node.js, and the Gemini API for real-time image analysis. Engineered a computer vision workflow capable of identifying ingredients from user-captured images and generating personalized recipe suggestions based on available items. Designed a responsive, mobile-first interface to deliver a seamless and intuitive “photo-to-table” user experience across devices.",
    stack: ["Gemini API", "React", "Node.js"],
    gradient: "from-purple-500/20 to-pink-500/20",
    accent: "#aa00ff",
    icon: "\ud83e\udd57",
    image: "/CA.png",
    github: "https://github.com/janidukalhara/Culinary-Assistant.git",
  },
  {
    title: "OEH — TREADS",
    tag: "Full-Stack E-Commerce",
    desc: "Military equipment storefront powered by Python backend logic and a dynamic React UI. Secure product management, catalog filtering & efficient state handling.",
    stack: ["Python", "React", "REST API"],
    gradient: "from-pink-500/20 to-rose-500/20",
    accent: "#ff00aa",
    icon: "\ud83d\udee1\ufe0f",
    image: "/OEH.png",
    github: "https://github.com/janidukalhara/OEH-TRADERS.git",
  },
  {
    title: "e-ScrapLink LK",
    tag: "Full-Stack E-Waste",
    desc: "Developed a Progressive Web Application (PWA) using Next.js and Laravel featuring AI-powered image recognition for accurate identification of electronic device components. Built a smart supplier–repairer matching engine to streamline component sourcing and repair workflows, contributing to improved operational efficiency and supporting sustainability initiatives aimed at reducing electronic waste by 30%.",
    stack: ["Next", "Laravel", "Gemini AI"],
    gradient: "from-orange-500/20 to-yellow-500/20",
    accent: "#fbbf24",
    icon: "♻️",
    image: "/escraping.png",
    github: "https://github.com/janidukalhara/eScrap-Link.git",
  },
  {
    title: "TERRAMIND",
    tag: "Full-Stack Waste Management Dashboard",
    desc: "Developed a data-driven waste management analytics dashboard using Vue.js and Laravel to forecast waste surges up to 48 hours in advance. Integrated NLP-based predictive models to enable real-time monitoring and intelligent decision support for waste management operations. Enhanced operational planning efficiency and contributed to an estimated 15% reduction in carbon emissions through optimized waste collection strategies.",
    stack: ["Vue", "Laravel", "NLP"],
    gradient: "from-violet-500/20 to-fuchsia-500/20",
    accent: "#a855f7",
    icon: "🚮",
    image: "/terramind.png",
    github: "https://github.com/janidukalhara/TerraMind-Analytics.git",
  },
];

const ProjectCard = ({ p, i }) => {
  const ref = useRef(null);
  const [flipped, setFlipped] = useState(false);

  const onMove = (e) => {
    if (flipped) return; // freeze tilt while flipped so back face stays flat
    const c = ref.current;
    if (!c) return;
    const r = c.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    // perspective lives on the parent, so this element only rotates
    c.style.transform = `rotateX(${-y * 8}deg) rotateY(${x * 10}deg)`;
  };
  const onLeave = () => {
    if (ref.current)
      ref.current.style.transform = "rotateX(0deg) rotateY(0deg)";
  };

  const handleFlip = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    setFlipped((v) => !v);
    if (ref.current)
      ref.current.style.transform = "rotateX(0deg) rotateY(0deg)";
  };

  const cardBase =
    "absolute inset-0 glass-strong rounded-3xl p-7 md:p-9 overflow-hidden border border-white/10 transition-colors";

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="group relative"
      style={{ perspective: "1500px" }}
    >
      {/* Tilt wrapper (mouse-driven rotateX/Y) — preserves 3D for nested flipper */}
      <div
        ref={ref}
        className="relative"
        style={{
          minHeight: 460,
          transformStyle: "preserve-3d",
          transition: "transform 0.4s cubic-bezier(0.23, 1, 0.32, 1)",
        }}
      >
        {/* Flip wrapper (independent rotateY toggle) */}
        <div
          className="relative w-full"
          style={{
            minHeight: 460,
            transformStyle: "preserve-3d",
            transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
            transition: "transform 0.9s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {/* FRONT FACE */}
          <div
            className={`${cardBase} hover:border-cyan-400/40`}
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              pointerEvents: flipped ? "none" : "auto",
            }}
          >
            <div className="shine-overlay" />
            <div
              className={`absolute -top-24 -right-24 w-64 h-64 bg-gradient-to-br ${p.gradient} blur-3xl opacity-50 group-hover:opacity-90 transition-opacity duration-700 rounded-full pointer-events-none`}
            />
            <div className="relative h-full flex flex-col pb-14">
              <div className="flex items-start justify-between mb-6">
                <div className="text-5xl">{p.icon}</div>
                <div className="flex gap-2">
                  <a
                    data-hover
                    href={p.github || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="p-2 rounded-full glass border border-white/10 hover:border-cyan-400/50 hover:text-cyan-400 transition-all"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    data-hover
                    href={p.live || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="p-2 rounded-full glass border border-white/10 hover:border-cyan-400/50 hover:text-cyan-400 transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div
                className="text-[10px] uppercase tracking-[0.3em] font-mono mb-2"
                style={{ color: p.accent }}
              >
                {p.tag}
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-3 group-hover:text-cyan-400 transition-colors">
                {p.title}
              </h3>
              <p className="text-white/60 text-sm leading-relaxed mb-6">
                {p.desc}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="text-[11px] px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-white/70 font-mono"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Flip button — bottom right, lifted above other layers */}
            <button
              type="button"
              data-hover
              onClick={handleFlip}
              onMouseDown={(e) => e.stopPropagation()}
              aria-label="Show project preview"
              className="absolute bottom-5 right-5 z-30 group/flip flex items-center gap-2 px-3 py-2 rounded-full glass border border-cyan-400/40 hover:border-cyan-400 hover:text-cyan-200 text-cyan-400 text-[11px] uppercase tracking-widest font-mono transition-all cursor-pointer"
              style={{
                boxShadow: "0 0 22px rgba(0,245,255,0.25)",
                pointerEvents: "auto",
              }}
            >
              <ImageIcon className="w-3.5 h-3.5 transition-transform group-hover/flip:rotate-12" />
              <span>Preview</span>
            </button>
          </div>

          {/* BACK FACE */}
          <div
            className={cardBase}
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
              padding: 0,
              pointerEvents: flipped ? "auto" : "none",
            }}
          >
            {/* Background image */}
            <div className="absolute inset-0">
              <img
                src={p.image}
                alt={p.title}
                className="w-full h-full object-cover"
                loading="lazy"
                draggable={false}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-[#0a0a0a]/30" />
              <div
                className="absolute inset-0 opacity-50"
                style={{
                  background: `radial-gradient(circle at 30% 30%, ${p.accent}33, transparent 60%)`,
                }}
              />
            </div>

            <div className="relative h-full flex flex-col justify-between p-7 md:p-9 z-10">
              <div className="flex items-start justify-between">
                <div>
                  <div
                    className="text-[10px] uppercase tracking-[0.3em] font-mono mb-1"
                    style={{ color: p.accent }}
                  >
                    {p.tag}
                  </div>
                  <div className="text-xl md:text-2xl font-bold">{p.title}</div>
                </div>
                <div className="flex gap-2">
                  <a
                    data-hover
                    href="#"
                    onClick={(e) => e.stopPropagation()}
                    className="p-2 rounded-full glass border border-white/15 hover:border-cyan-400/60 hover:text-cyan-400 transition-all"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    data-hover
                    href="#"
                    onClick={(e) => e.stopPropagation()}
                    className="p-2 rounded-full glass border border-white/15 hover:border-cyan-400/60 hover:text-cyan-400 transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="flex items-end justify-between gap-2">
                <div className="flex flex-wrap gap-1.5 max-w-[60%]">
                  {p.stack.slice(0, 3).map((s) => (
                    <span
                      key={s}
                      className="text-[10px] px-2 py-1 rounded-md bg-black/50 border border-white/15 text-white/80 font-mono backdrop-blur"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  data-hover
                  onClick={handleFlip}
                  onMouseDown={(e) => e.stopPropagation()}
                  aria-label="Back to details"
                  className="z-30 flex items-center gap-2 px-3 py-2 rounded-full glass-strong border border-cyan-400/40 hover:border-cyan-400 hover:text-cyan-200 text-cyan-400 text-[11px] uppercase tracking-widest font-mono transition-all cursor-pointer"
                  style={{
                    boxShadow: "0 0 20px rgba(0,245,255,0.25)",
                    pointerEvents: "auto",
                  }}
                >
                  <Undo2 className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => (
  <section id="projects" className="relative py-16 md:py-32 px-4 md:px-6">
    <div className="max-w-6xl mx-auto">
      <SectionTitle
        kicker="03 — Selected Work"
        title="Featured Projects"
        subtitle="Production-ready applications spanning healthcare, AI, e-commerce, and SaaS."
      />
      <div className="grid md:grid-cols-2 gap-6">
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.title} p={p} i={i} />
        ))}
      </div>
    </div>
  </section>
);

// ---------- 3D INTERACTIVE ----------
const Interactive3D = () => (
  <section id="experience" className="relative py-16 md:py-32 px-4 md:px-6 overflow-hidden">
    <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 blur-3xl rounded-full pointer-events-none" />
    <div className="max-w-6xl mx-auto relative">
      <SectionTitle
        kicker="04 — Interactive"
        title="Project Cube"
        subtitle="Drag to rotate. Each face reveals a project from my portfolio in 3D space."
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-[320px] sm:h-[420px] md:h-[600px] glass-strong rounded-3xl overflow-hidden glow-border"
      >
        <ProjectCube />
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.3em] text-cyan-400/70 flex items-center gap-2 font-mono pointer-events-none">
          <Box className="w-3 h-3" /> <span className="hidden md:inline">Drag to rotate · Hover to slow</span><span className="md:hidden">Touch &amp; drag to rotate</span>
        </div>
      </motion.div>
    </div>
  </section>
);

// ---------- EDUCATION ----------
const EDUCATION_DATA = [
  {
    title: "B.Sc.(Hons) Computer Science In Software Engineering (First Class)",
    institution: "Kingston University UK, via ESU",
    period: "June 2025 — June 2026",
    status: "Completed",
    accent: "#00f5ff",
    instColor: "#a855f7",
    icon: "grad",
    detail:
      "Completed advanced studies in computer science, focusing on modern software engineering practices, AI, Advanced Data Modelling, Data Analysis and distributed systems.",
  },
  {
    title: "Diploma in Full-Stack Development",
    institution: "University of Moratuwa",
    period: "Dec 2023 — Dec 2024",
    status: "Completed",
    accent: "#00f5ff",
    instColor: "#a855f7",
    icon: "code",
    detail:
      "Intensive program covering modern web development stacks, cloud deployment, and system architecture.",
  },
  {
    title: "HND in Software Engineering",
    institution: "ESU (Pearson BTEC)",
    period: "Sep 2023 — April 2025",
    status: "Completed",
    accent: "#00f5ff",
    instColor: "#00f5ff",
    icon: "grad",
    detail:
      "Comprehensive higher national diploma covering OOP, databases, web development, ui/ux, security  and software architecture principles.",
  },
  {
    title: "Advanced Level",
    institution: "D.S. Senanayake College, Colombo 07",
    period: "2022",
    status: "Completed",
    accent: "#00f5ff",
    instColor: "#00f5ff",
    icon: "school",
    detail:
      "ICT (B) · Combined Mathematics (C) · Physics (C) · General English (C)",
  },
  {
    title: "Ordinary Level",
    institution: "Science College, Mount Lavinia",
    period: "2019",
    status: "Completed",
    accent: "#00f5ff",
    instColor: "#00f5ff",
    icon: "school",
    detail:
      "8 A's · 1 C — strong academic foundation across sciences and mathematics.",
  },
];

const TimelineIcon = ({ type }) => {
  if (type === "grad")
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-5 h-5"
      >
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 1.5 9 1.5 12 0v-5" />
      </svg>
    );
  if (type === "code")
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-5 h-5"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    );
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-5"
    >
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
};

const TimelineCard = ({ edu, i }) => {
  const ref = useRef(null);
  const isLeft = i % 2 !== 0;

  const onMove = (e) => {
    const c = ref.current;
    if (!c) return;
    const r = c.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    c.style.transform = `perspective(1000px) rotateX(${-y * 5}deg) rotateY(${x * 7}deg) translateZ(0)`;
  };
  const onLeave = () => {
    if (ref.current)
      ref.current.style.transform = "perspective(1000px) rotateX(0) rotateY(0)";
  };

  return (
    <div className="relative grid grid-cols-[1fr_80px_1fr] items-center mb-0">
      {/* LEFT SIDE */}
      <div className={`${isLeft ? "block" : "invisible"} pr-6`}>
        {isLeft && (
          <motion.div
            data-hover
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.7,
              delay: i * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            onMouseMove={onMove}
            onMouseLeave={onLeave}
            className="group"
          >
            <div
              ref={ref}
              className="glass-strong rounded-2xl p-6 border border-white/10 hover:border-cyan-400/40 transition-all duration-300 relative overflow-hidden"
              style={{
                transition:
                  "transform 0.4s cubic-bezier(0.23,1,0.32,1), border-color 0.3s",
              }}
            >
              <div className="shine-overlay" />
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-cyan-500/10 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              <div
                className="inline-block text-[10px] font-mono uppercase tracking-[0.25em] px-3 py-1 rounded-full glass border border-white/15 mb-4"
                style={{ color: edu.accent }}
              >
                {edu.period}
              </div>
              <h3 className="text-xl font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors leading-snug">
                {edu.title}
              </h3>
              <p
                className="text-sm font-medium mb-3"
                style={{ color: edu.instColor }}
              >
                {edu.institution}
              </p>
              <p className="text-white/55 text-sm leading-relaxed">
                {edu.detail}
              </p>
            </div>
          </motion.div>
        )}
      </div>

      {/* CENTER — icon node + line */}
      <div className="flex flex-col items-center relative">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{
            duration: 0.5,
            delay: i * 0.1 + 0.15,
            type: "spring",
            stiffness: 260,
            damping: 20,
          }}
          className="relative z-10 w-12 h-12 rounded-full glass-strong border-2 border-cyan-400/70 flex items-center justify-center text-cyan-400 my-6"
          style={{ boxShadow: "0 0 20px rgba(0,245,255,0.3)" }}
        >
          <TimelineIcon type={edu.icon} />
        </motion.div>
      </div>

      {/* RIGHT SIDE */}
      <div className={`${!isLeft ? "block" : "invisible"} pl-6`}>
        {!isLeft && (
          <motion.div
            data-hover
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.7,
              delay: i * 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            onMouseMove={onMove}
            onMouseLeave={onLeave}
            className="group"
          >
            <div
              ref={ref}
              className="glass-strong rounded-2xl p-6 border border-white/10 hover:border-cyan-400/40 transition-all duration-300 relative overflow-hidden"
              style={{
                transition:
                  "transform 0.4s cubic-bezier(0.23,1,0.32,1), border-color 0.3s",
              }}
            >
              <div className="shine-overlay" />
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-violet-500/10 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              <div
                className="inline-block text-[10px] font-mono uppercase tracking-[0.25em] px-3 py-1 rounded-full glass border border-white/15 mb-4"
                style={{ color: edu.accent }}
              >
                {edu.period}
              </div>
              <h3 className="text-xl font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors leading-snug">
                {edu.title}
              </h3>
              <p
                className="text-sm font-medium mb-3"
                style={{ color: edu.instColor }}
              >
                {edu.institution}
              </p>
              <p className="text-white/55 text-sm leading-relaxed">
                {edu.detail}
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

const Education = () => (
  <section id="education" className="relative py-16 md:py-32 px-4 md:px-6">
    <div className="absolute inset-0 grid-bg opacity-15 pointer-events-none" />
    <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-cyan-500/5 blur-3xl rounded-full pointer-events-none" />
    <div className="max-w-5xl mx-auto relative">
      <SectionTitle
        kicker="05 — Education"
        title="Academic Journey"
        subtitle="Degrees, diplomas and the foundations that shaped how I think and build."
      />

      {/* Timeline container with vertical line */}
      <div className="relative">
        {/* Vertical gradient line */}
        <div
          className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px pointer-events-none"
          style={{
            background:
              "linear-gradient(to bottom, transparent, #00f5ff55 10%, #a855f755 50%, #00f5ff55 90%, transparent)",
          }}
        />
        {EDUCATION_DATA.map((edu, i) => (
          <TimelineCard key={edu.title} edu={edu} i={i} />
        ))}
      </div>
    </div>
  </section>
);

// ---------- BLOG ----------
const POSTS = [
  {
    title: "Building with the Gemini API: A Practical Field Guide",
    excerpt:
      "Lessons from shipping the Culinary Assistant — vision pipelines, structured output, and turning prompts into product features users actually love.",
    tag: "AI · Gemini",
    accent: "#ff6ad5",
    date: "Jun 18, 2025",
    read: "8 min",
    cover: "/gemini.png",
    content: `
## Building with the Gemini API: A Practical Field Guide
 
When I started building the **Culinary Assistant**, I had one goal: let users photograph whatever's in their fridge and get a real recipe back in seconds. Simple idea. Harder than it sounds.
 
### Vision Pipelines — What Actually Works
 
The Gemini Vision API is remarkably good at identifying ingredients from images, but raw outputs need post-processing. Here's the pipeline I settled on:
 
1. **Image pre-processing** — resize to 1024px max, convert to base64
2. **Structured prompt** — ask Gemini to return JSON only: \`{ ingredients: [], confidence: [] }\`
3. **Validation layer** — strip hallucinations using a known-ingredient dictionary
4. **Recipe generation** — second Gemini call with the cleaned ingredient list
 
### Structured Output — The Game Changer
 
The biggest win was switching from free-form text responses to JSON mode. Instead of parsing prose, I get structured data I can directly map to UI components.
 
\`\`\`js
const result = await genAI.generateContent({
  contents: [{ parts: [{ inlineData: { mimeType, data } }, { text: prompt }] }],
  generationConfig: { responseMimeType: 'application/json' }
});
\`\`\`
 
### Lessons Learned
 
- **Always validate model output** — Gemini is confident even when wrong
- **Stream long responses** — users bail after 3 seconds of nothing
- **Cache aggressively** — same image shouldn't cost two API calls
- **Prompt versioning** — treat prompts like code, version control them
 
The result: a photo-to-recipe pipeline under 4 seconds with 91% ingredient accuracy. Worth every debug session.
    `,
  },
  {
    title: "MERN at Scale: Lessons from MediLink",
    excerpt:
      "Schema design for sensitive medical uploads, queue patterns for quotation flows, and how I cut turnaround time end-to-end.",
    tag: "MERN · Architecture",
    accent: "#00f5ff",
    date: "May 02, 2025",
    read: "6 min",
    cover: "/mern.png",
    content: `
## MERN at Scale: Lessons from PharmaQuote
 
PharmaQuote started as a simple prescription upload tool. It became a lesson in what happens when real users hit your system at scale.
 
### Schema Design for Medical Data
 
Medical data is sensitive. Every prescription upload needed audit trails, access control, and soft deletes. MongoDB's flexible schema is a double-edged sword here.
 
\`\`\`js
const prescriptionSchema = new Schema({
  patientId: { type: ObjectId, ref: 'User', required: true },
  fileUrl: { type: String, required: true },
  status: { type: String, enum: ['pending', 'processing', 'quoted', 'fulfilled'] },
  auditLog: [{ action: String, by: ObjectId, at: Date }],
  deletedAt: { type: Date, default: null }, // soft delete
}, { timestamps: true });
\`\`\`
 
### Queue Patterns for Quotation Flows
 
The biggest performance bottleneck was synchronous pharmacy matching. Every prescription triggered N pharmacy API calls — blocking the response for 8+ seconds.
 
**The fix:** Bull queue with Redis. Upload returns instantly, processing happens async, client polls for status.
 
- Upload endpoint → pushes job to queue → returns jobId
- Worker → processes matching → updates DB
- Client → polls \`/api/quote/:jobId/status\` every 2s
 
### Results
 
Turnaround dropped from **8.2 seconds** to **under 1.5 seconds** perceived by users. Queue throughput: 200+ prescriptions/minute on a single worker.
    `,
  },
  {
    title: "From Figma to Production Without the Pain",
    excerpt:
      "My pipeline for translating high-fidelity prototypes into shipped UIs — design tokens, component contracts, and automation that pays back weekly.",
    tag: "Design · UX",
    accent: "#a259ff",
    date: "Apr 14, 2025",
    read: "5 min",
    cover: "/Edu.png",
    content: `
## From Figma to Production Without the Pain
 
The gap between a Figma mockup and a shipped UI costs projects weeks. Here's the pipeline I refined across five production projects.
 
### Design Tokens First
 
Before writing a single component, export your design tokens from Figma as CSS variables. Colors, spacing, radii, shadows — everything.
 
\`\`\`css
:root {
  --color-accent: #00f5ff;
  --color-surface: rgba(255,255,255,0.05);
  --radius-card: 1.5rem;
  --shadow-glow: 0 0 30px rgba(0,245,255,0.3);
}
\`\`\`
 
### Component Contracts
 
Every component gets a written contract before code: what props it accepts, what states it has, what it emits. This prevents the "I'll just hardcode this for now" trap.
 
### The Automation That Pays Back
 
- **Figma → GitHub** via tokens-studio: design changes auto-PR your token file
- **Storybook** for visual regression — catch UI breaks before they ship
- **Chromatic** for screenshot diffs on every PR
 
### The Result
 
On my last three projects, the Figma-to-shipped timeline dropped from 3 weeks to under 6 days. The investment in tooling pays back on week two.
    `,
  },
  {
    title: "Why I Built a 3D Portfolio (and What I Learned)",
    excerpt:
      "React Three Fiber, Lenis smooth scroll, custom cursors and the small details that make a portfolio feel premium without killing performance.",
    tag: "Three.js · Web",
    accent: "#00ff88",
    date: "Mar 29, 2025",
    read: "7 min",
    cover: "/3D.png",
    content: `
## Why I Built a 3D Portfolio (and What I Learned)
 
Every developer has a portfolio. I wanted mine to feel like a product, not a resume. That decision led me deep into React Three Fiber, shader math, and performance debugging.
 
### React Three Fiber — The Right Abstraction
 
Three.js raw is powerful but verbose. R3F brings React's component model to 3D, which means I can colocate 3D logic with UI logic.
 
\`\`\`jsx
<Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
  <ambientLight intensity={0.5} />
  <FloatingParticles count={200} />
  <OrbitControls enableZoom={false} autoRotate />
</Canvas>
\`\`\`
 
### Lenis Smooth Scroll
 
Native scroll is choppy on most displays. Lenis gives you butter-smooth scrolling with one config:
 
\`\`\`js
const lenis = new Lenis({ duration: 1.2, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
\`\`\`
 
### Performance — The Real Battle
 
3D + animations + scroll effects = frame drops on mid-range hardware. My fixes:
 
- **Suspend 3D components** — don't block initial paint
- **Reduce particle count** on mobile via \`useMediaQuery\`
- **Dispose geometries** on unmount — memory leaks kill return visits
- **Lighthouse score: 94** after optimization
 
### The Details That Matter Most
 
Custom cursor, magnetic buttons, page loader with progress — none of these are "necessary" but together they signal craft. Users notice.
    `,
  },
];

// Simple markdown-like renderer
const renderContent = (text) => {
  const lines = text.trim().split("\n");
  return lines.map((line, i) => {
    if (line.startsWith("## "))
      return (
        <h2
          key={i}
          className="text-2xl md:text-3xl font-black gradient-text mb-6 mt-2"
        >
          {line.slice(3)}
        </h2>
      );
    if (line.startsWith("### "))
      return (
        <h3 key={i} className="text-lg font-bold text-cyan-400 mb-3 mt-6">
          {line.slice(4)}
        </h3>
      );
    if (line.startsWith("- "))
      return (
        <li
          key={i}
          className="text-white/70 text-sm leading-relaxed ml-4 mb-1 list-disc"
        >
          {line.slice(2).replace(/\*\*(.*?)\*\*/g, (_, m) => m)}
        </li>
      );
    if (line.startsWith("```")) return null;
    if (line.trim() === "") return <div key={i} className="mb-2" />;
    // code block content — simple styling
    if (line.startsWith("  ") || line.startsWith("\t"))
      return (
        <code
          key={i}
          className="block font-mono text-xs text-emerald-400/90 bg-white/5 px-3 py-0.5 rounded"
        >
          {line.trim()}
        </code>
      );
    // bold inline
    const parts = line.split(/\*\*(.*?)\*\*/g);
    return (
      <p key={i} className="text-white/65 text-sm leading-relaxed mb-3">
        {parts.map((p, j) =>
          j % 2 === 1 ? (
            <strong key={j} className="text-white font-semibold">
              {p}
            </strong>
          ) : (
            p
          ),
        )}
      </p>
    );
  });
};

// Article Popup Modal
const ArticleModal = ({ post, onClose }) => {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8"
      onClick={onClose}
    >
      {/* Liquid glass backdrop */}
      <div
        className="absolute inset-0"
        style={{
          backdropFilter: "blur(24px) saturate(180%) brightness(0.4)",
          WebkitBackdropFilter: "blur(24px) saturate(180%) brightness(0.4)",
          background:
            "radial-gradient(ellipse at 30% 20%, rgba(0,245,255,0.08) 0%, transparent 60%), radial-gradient(ellipse at 70% 80%, rgba(168,85,247,0.08) 0%, transparent 60%), rgba(10,10,10,0.75)",
        }}
      />
      {/* Liquid blobs behind modal */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full"
          style={{
            background: `radial-gradient(circle, ${post.accent}18, transparent 70%)`,
            filter: "blur(40px)",
          }}
        />
        <motion.div
          animate={{ x: [0, -25, 0], y: [0, 30, 0] }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(168,85,247,0.15), transparent 70%)",
            filter: "blur(40px)",
          }}
        />
      </div>

      {/* Modal content */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 30 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[88vh] flex flex-col rounded-3xl overflow-hidden border border-white/15"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.03) 100%)",
          backdropFilter: "blur(40px) saturate(200%)",
          WebkitBackdropFilter: "blur(40px) saturate(200%)",
          boxShadow: `0 0 0 1px rgba(255,255,255,0.08), 0 32px 80px rgba(0,0,0,0.6), 0 0 60px ${post.accent}22`,
        }}
      >
        <div className="shine-overlay rounded-3xl" />

        {/* Hero image */}
        <div className="relative h-52 md:h-64 flex-shrink-0 overflow-hidden">
          <img
            src={post.cover}
            alt={post.title}
            className="w-full h-full object-cover"
            draggable={false}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-[#0d0d0d]/50 to-transparent" />
          <div
            className="absolute inset-0 opacity-40"
            style={{
              background: `radial-gradient(circle at 30% 50%, ${post.accent}44, transparent 65%)`,
            }}
          />
          {/* Tag */}
          <div
            className="absolute bottom-4 left-6 text-[10px] uppercase tracking-[0.3em] font-mono px-3 py-1 rounded-full glass border border-white/20"
            style={{ color: post.accent }}
          >
            {post.tag}
          </div>
          {/* Close button */}
          
        </div>

        {/* Scrollable body */}
        <div
          className="flex-1 overflow-y-auto px-6 md:px-8 py-6 scroll-smooth"
          style={{
            scrollbarWidth: "thin",
            scrollbarColor: `${post.accent}44 transparent`,
          }}
        >
          {/* Meta */}
          <div className="flex items-center gap-4 text-[11px] text-white/40 font-mono mb-4">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3 h-3" />
              {post.date}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3 h-3" />
              {post.read} read
            </span>
          </div>
          {/* Article body */}
          <div className="prose-custom">{renderContent(post.content)}</div>
        </div>

        {/* Footer bar */}
        <div className="flex-shrink-0 px-6 md:px-8 py-4 border-t border-white/8 flex items-center justify-between">
          <span className="text-[10px] uppercase tracking-[0.3em] font-mono text-white/30">
            Janidu Kalhara
          </span>
          <button
            onClick={onClose}
            data-hover
            className="flex items-center gap-2 text-xs font-mono text-white/40 hover:text-white/80 transition-colors"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="w-3.5 h-3.5"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
            Close article
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

const BlogCard = ({ post, i, onOpen }) => {
  const ref = useRef(null);
  const onMove = (e) => {
    const c = ref.current;
    if (!c) return;
    const r = c.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    c.style.transform = `perspective(1000px) rotateX(${-y * 5}deg) rotateY(${x * 7}deg) translateZ(0)`;
  };
  const onLeave = () => {
    if (ref.current)
      ref.current.style.transform = "perspective(1000px) rotateX(0) rotateY(0)";
  };

  return (
    <motion.div
      data-hover
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="tilt-card group relative block cursor-pointer"
      onClick={() => onOpen(post)}
    >
      <div
        ref={ref}
        className="tilt-card relative glass-strong rounded-3xl overflow-hidden border border-white/10 hover:border-cyan-400/40 transition-colors h-full flex flex-col"
      >
        <div className="shine-overlay" />

        {/* Cover */}
        <div className="relative h-48 overflow-hidden">
          <img
            src={post.cover}
            alt={post.title}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            draggable={false}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/40 to-transparent" />
          <div
            className="absolute inset-0 opacity-50"
            style={{
              background: `radial-gradient(circle at 30% 30%, ${post.accent}33, transparent 60%)`,
            }}
          />
          <div
            className="absolute top-4 left-4 text-[10px] uppercase tracking-[0.3em] font-mono px-2.5 py-1 rounded-full glass border border-white/15"
            style={{ color: post.accent }}
          >
            {post.tag}
          </div>
          {/* Arrow icon — click to open */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpen(post);
            }}
            data-hover
            className="absolute top-4 right-4 p-2 rounded-full glass border border-white/15 group-hover:border-cyan-400/60 group-hover:text-cyan-400 group-hover:bg-cyan-400/10 transition-all"
          >
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Body */}
        <div className="relative p-6 flex flex-col flex-1">
          <h3 className="text-lg md:text-xl font-bold leading-snug mb-3 group-hover:text-cyan-400 transition-colors line-clamp-2">
            {post.title}
          </h3>
          <p className="text-white/60 text-sm leading-relaxed mb-5 line-clamp-3 flex-1">
            {post.excerpt}
          </p>
          <div className="flex items-center justify-between text-[11px] text-white/40 font-mono pt-4 border-t border-white/5">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3 h-3" /> {post.date}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3 h-3" /> {post.read}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Blog = () => {
  const [activePost, setActivePost] = useState(null);

  return (
    <section id="blog" className="relative py-16 md:py-32 px-4 md:px-6">
      <div className="absolute inset-0 grid-bg opacity-15 pointer-events-none" />
      <div className="max-w-6xl mx-auto relative">
        <SectionTitle
          kicker="06 — Writing"
          title="Latest Articles"
          subtitle="Notes from the build — AI, MERN, design systems & creative web."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {POSTS.map((post, i) => (
            <BlogCard
              key={post.title}
              post={post}
              i={i}
              onOpen={setActivePost}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 text-center"
        >
          <a
            href="#"
            data-hover
            onClick={(e) => e.preventDefault()}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass border border-cyan-400/30 hover:border-cyan-400 hover:text-cyan-200 text-cyan-400 text-sm font-semibold transition-all"
            style={{ boxShadow: "0 0 24px rgba(0,245,255,0.18)" }}
          >
            <BookOpen className="w-4 h-4" />
            Read the journal
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>

      {/* Article Modal */}
      {activePost && (
        <ArticleModal post={activePost} onClose={() => setActivePost(null)} />
      )}
    </section>
  );
};

// ---------- CONTACT ----------
const Contact = () => {
  const [state, handleSubmit] = useForm("mpqbjbpq");

  return (
    <section id="contact" className="relative py-16 md:py-32 px-4 md:px-6">
      <div className="max-w-5xl mx-auto">
        <SectionTitle
          kicker="07 — Get In Touch"
          title="Let's Build Something"
          subtitle="Recruiters, tech leads, freelance clients — my inbox is open."
        />
        <div className="grid md:grid-cols-5 gap-6">
          {/* Left info panel - keep exactly as it was */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="md:col-span-2 glass-strong rounded-3xl p-8 space-y-6 glow-border"
          >
            <div>
              <div className="text-xs uppercase tracking-widest text-cyan-400 mb-2 font-mono">
                Direct
              </div>
              <a
                data-hover
                href="mailto:janidukalhara99@gmail.com"
                className="flex items-center gap-3 hover:text-cyan-400 transition-colors group"
              >
                <span className="p-2 rounded-lg glass border border-white/10 group-hover:border-cyan-400/50">
                  <Mail className="w-4 h-4" />
                </span>
                <span className="text-sm">janidukalhara99@gmail.com</span>
              </a>
            </div>
            <div>
              <a
                data-hover
                href="tel:+94770196899"
                className="flex items-center gap-3 hover:text-cyan-400 transition-colors group"
              >
                <span className="p-2 rounded-lg glass border border-white/10 group-hover:border-cyan-400/50">
                  <Phone className="w-4 h-4" />
                </span>
                <span className="text-sm">+94 77 019 6899</span>
              </a>
            </div>
            <div>
              <a
                data-hover
                href="https://maps.app.goo.gl/ijnFRpPTFzUFQs9c8"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white/70 hover:text-cyan-400 transition-colors group"
              >
                <span className="p-2 rounded-lg glass border border-white/10 group-hover:border-cyan-400/50">
                  <MapPin className="w-4 h-4" />
                </span>
                <span className="text-sm">Mount Lavinia, Sri Lanka</span>
              </a>
            </div>
            <div className="pt-4 border-t border-white/10">
              <div className="text-xs uppercase tracking-widest text-cyan-400 mb-3 font-mono">
                Social
              </div>
              <div className="flex gap-2">
                {[
                  { Icon: Github, href: "https://github.com/janidukalhara"},
                  {
                    Icon: Linkedin,
                    href: "https://www.linkedin.com/in/janidu-perera",
                  },
                  { Icon: Mail, href: "mailto:janidukalhara99@gmail.com"},
                ].map(({ Icon, href }, i) => (
                  <a
                    key={i}
                    data-hover
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl glass border border-white/10 hover:border-cyan-400/50 hover:text-cyan-400 hover:scale-110 transition-all"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
            <div className="pt-4">
              <div className="inline-flex items-center gap-2 text-xs text-emerald-400">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                Available for new projects
              </div>
            </div>
          </motion.div>

          {/* Right - Formspree form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="md:col-span-3"
          >
            {state.succeeded ? (
              <div className="glass-strong rounded-3xl p-8 flex flex-col items-center justify-center text-center space-y-4 min-h-[300px]">
                <div className="w-16 h-16 rounded-full bg-cyan-400/20 border border-cyan-400/50 flex items-center justify-center">
                  <Send className="w-7 h-7 text-cyan-400" />
                </div>
                <div className="text-xl font-bold text-white">
                  Message Sent ✓
                </div>
                <div className="text-sm text-white/50">
                  Thanks for reaching out! I'll get back to you soon.
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="glass-strong rounded-3xl p-8 space-y-5"
              >
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-white/50 mb-1 block">
                      Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      required
                      data-hover
                      className="w-full bg-transparent border-b border-white/15 focus:border-cyan-400 outline-none py-2 text-white placeholder-white/30 transition-colors"
                      placeholder="Janidu Perera"
                    />
                    <ValidationError
                      prefix="Name"
                      field="name"
                      errors={state.errors}
                      className="text-red-400 text-xs mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-white/50 mb-1 block">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      required
                      data-hover
                      className="w-full bg-transparent border-b border-white/15 focus:border-cyan-400 outline-none py-2 text-white placeholder-white/30 transition-colors"
                      placeholder="janidu@company.com"
                    />
                    <ValidationError
                      prefix="Email"
                      field="email"
                      errors={state.errors}
                      className="text-red-400 text-xs mt-1"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-white/50 mb-1 block">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    data-hover
                    className="w-full bg-transparent border-b border-white/15 focus:border-cyan-400 outline-none py-2 text-white placeholder-white/30 resize-none transition-colors"
                    placeholder="Tell me about your project..."
                  />
                  <ValidationError
                    prefix="Message"
                    field="message"
                    errors={state.errors}
                    className="text-red-400 text-xs mt-1"
                  />
                </div>
                <button
                  type="submit"
                  data-hover
                  disabled={state.submitting}
                  className="group w-full md:w-auto px-7 py-3 rounded-full bg-cyan-400 text-black font-semibold text-sm hover:scale-105 transition-transform disabled:opacity-60 flex items-center gap-2"
                  style={{ boxShadow: "0 0 30px rgba(0,245,255,0.4)" }}
                >
                  {state.submitting ? (
                    "Sending..."
                  ) : (
                    <>
                      {" "}
                      Send Message{" "}
                      <Send className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />{" "}
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// ---------- FOOTER ----------
const Footer = () => (
  <footer className="relative px-6 py-10 border-t border-white/5">
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/40">
      <div className="font-mono">
        {new Date().getFullYear()} Janidu Kalhara Perera
      </div>
      <div className="flex items-center gap-2">
        <Zap className="w-3 h-3 text-cyan-400" />
        Crafted with Next.js, Three.js & a lot of{" "}
        <span className="text-cyan-400">curiosity</span>.
      </div>
    </div>
  </footer>
);

// ---------- APP ----------
const App = () => {
  // Lenis smooth scrolling
  useEffect(() => {
    let lenis;
    let rafId;
    (async () => {
      const Lenis = (await import("lenis")).default;
      lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      const raf = (time) => {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    })();
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (lenis) lenis.destroy();
    };
  }, []);

  return (
    <main className="relative noise-bg">
      <PageLoader />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <MobileNav />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Interactive3D />
      <Education />
      <Blog />
      <Contact />
      <Footer />
    </main>
  );
};

export default App;