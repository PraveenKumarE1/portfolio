import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";

interface SkillCategoryCard {
  id: number;
  title: string;
  tag: string;
  subtitle: string;
  icon: string;
  accent: string;
  glowRgba: string;
  badgeBg: string;
  items: string[];
}

const skillCategories: SkillCategoryCard[] = [
  {
    id: 1,
    title: "Programming Languages",
    tag: "LANGUAGES",
    subtitle: "Core programming and query languages for AI pipelines, backend services, and web UI.",
    icon: "ri-code-s-slash-line",
    accent: "#FACC15",
    glowRgba: "rgba(250, 204, 21, 0.28)",
    badgeBg: "rgba(250, 204, 21, 0.14)",
    items: ["Python", "Java", "HTML", "SQL"],
  },
  {
    id: 2,
    title: "Domains",
    tag: "SPECIALIZATIONS",
    subtitle: "Engineering verticals combining intelligent systems, data insights, and full-stack web apps.",
    icon: "ri-compass-3-line",
    accent: "#38BDF8",
    glowRgba: "rgba(56, 189, 248, 0.30)",
    badgeBg: "rgba(56, 189, 248, 0.14)",
    items: ["Artificial Intelligence", "Data Science", "Full-Stack Web Development"],
  },
  {
    id: 3,
    title: "Core Areas",
    tag: "CORE FOCUS",
    subtitle: "Analytical and modeling foundations driving autonomous predictions and computer vision.",
    icon: "ri-brain-line",
    accent: "#8B5CF6",
    glowRgba: "rgba(139, 92, 246, 0.30)",
    badgeBg: "rgba(139, 92, 246, 0.14)",
    items: ["AI", "ML", "Data Analysis"],
  },
  {
    id: 4,
    title: "Database",
    tag: "DATA STORES",
    subtitle: "Structured relational tables and flexible NoSQL document databases for production apps.",
    icon: "ri-database-2-line",
    accent: "#22C55E",
    glowRgba: "rgba(34, 197, 94, 0.28)",
    badgeBg: "rgba(34, 197, 94, 0.14)",
    items: ["MongoDB", "MySQL"],
  },
  {
    id: 5,
    title: "Frameworks",
    tag: "WEB STACK",
    subtitle: "Modern component-driven interfaces and asynchronous server runtimes.",
    icon: "ri-reactjs-line",
    accent: "#22D3EE",
    glowRgba: "rgba(34, 211, 238, 0.28)",
    badgeBg: "rgba(34, 211, 238, 0.14)",
    items: ["Node.js", "React.js"],
  },
  {
    id: 6,
    title: "Tools",
    tag: "PLATFORMS",
    subtitle: "Everyday development environments, GPU notebooks, cloud hosting, and AI copilots.",
    icon: "ri-tools-line",
    accent: "#A855F7",
    glowRgba: "rgba(168, 85, 247, 0.28)",
    badgeBg: "rgba(168, 85, 247, 0.14)",
    items: ["VS Code", "Colab", "GitHub", "AWS", "Claude"],
  },
];

const AUTOPLAY_INTERVAL = 2800;

export default function Skills() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewMode, setViewMode] = useState<"3d" | "grid">("3d");
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [mouseTilt, setMouseTilt] = useState<number>(0);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : skillCategories.length - 1));
  }, []);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev < skillCategories.length - 1 ? prev + 1 : 0));
  }, []);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const diff = e.touches[0].clientX - touchStartX;
    setMouseTilt((diff / 400) * 15);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (diff > 40) handlePrev();
    else if (diff < -40) handleNext();
    setTouchStartX(null);
    setMouseTilt(0);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normalizedX = (e.clientX - rect.left) / rect.width - 0.5;
    setMouseTilt(normalizedX * 14);
  };

  const handleMouseLeave = () => {
    setMouseTilt(0);
  };

  // Same 2.8s automatic 3D carousel rotation as Certifications
  useEffect(() => {
    if (viewMode !== "3d" || skillCategories.length <= 1) return;
    const timer = setInterval(() => {
      handleNext();
    }, AUTOPLAY_INTERVAL);
    return () => clearInterval(timer);
  }, [viewMode, handleNext]);

  return (
    <section id="skills" className="relative py-20 bg-[#06070B] overflow-hidden">
      {/* Figma Pic Cyan + Violet Ambient Glow */}
      <div
        className="absolute top-1/4 -right-32 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(56,189,248,0.2) 0%, rgba(124,58,237,0.14) 50%, transparent 75%)",
          filter: "blur(90px)",
        }}
      />
      <div
        className="absolute bottom-10 -left-32 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(124,58,237,0.16) 0%, transparent 75%)",
          filter: "blur(90px)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6 text-left">
          <div>
            <span className="text-xs font-unbounded text-[#38BDF8] tracking-widest uppercase block mb-2">
              // 02 · SKILLS
            </span>
            <h2 className="font-unbounded text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              My <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] to-[#A78BFA]">Skills</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 glass-pill p-1 rounded-full">
              <button
                onClick={() => setViewMode("3d")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-montserrat transition-all ${
                  viewMode === "3d"
                    ? "bg-[#0891B2] text-white shadow-md shadow-[#38BDF8]/30"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <i className="ri-compass-3-line" />
                <span>3D Carousel</span>
              </button>
              <button
                onClick={() => setViewMode("grid")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-montserrat transition-all ${
                  viewMode === "grid"
                    ? "bg-[#0891B2] text-white shadow-md shadow-[#38BDF8]/30"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <i className="ri-grid-fill" />
                <span>Grid View</span>
              </button>
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════════════════
            PART 1: 3D ROTATING SKILL CAROUSEL (Matches Certificates Rotation)
            ══════════════════════════════════════════════════ */}
        {viewMode === "3d" ? (
          <div
            className="relative py-4 select-none touch-pan-y cursor-grab active:cursor-grabbing mb-12"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <div
              className="relative w-full h-[320px] sm:h-[345px] flex items-center justify-center overflow-visible"
              style={{ perspective: "1300px" }}
            >
              {skillCategories.map((cat, idx) => {
                const offset = idx - currentIndex;
                const total = skillCategories.length;

                let wrappedOffset = offset;
                if (wrappedOffset > total / 2) wrappedOffset -= total;
                if (wrappedOffset < -total / 2) wrappedOffset += total;

                const isCurrent = wrappedOffset === 0;
                const isVisible = Math.abs(wrappedOffset) <= 3;
                if (!isVisible) return null;

                const translateX = wrappedOffset * 265;
                const translateZ = -Math.abs(wrappedOffset) * 165;
                const rotateY = wrappedOffset * -28;
                const scale = Math.max(0.72, 1 - Math.abs(wrappedOffset) * 0.12);
                const opacity = Math.max(0.2, 1 - Math.abs(wrappedOffset) * 0.26);
                const zIndex = 50 - Math.abs(wrappedOffset) * 10;

                return (
                  <motion.div
                    key={cat.id}
                    onClick={() => {
                      if (!isCurrent) setCurrentIndex(idx);
                    }}
                    animate={{
                      x: translateX,
                      z: translateZ,
                      rotateY: rotateY + mouseTilt,
                      scale,
                      opacity,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 250,
                      damping: 26,
                    }}
                    style={{
                      position: "absolute",
                      width: "430px",
                      maxWidth: "90vw",
                      height: "272px",
                      zIndex,
                      transformStyle: "preserve-3d",
                      cursor: isCurrent ? "default" : "pointer",
                    }}
                    className="flex flex-col justify-between"
                  >
                    {/* Clean Glass Card in ATM Card Size (430x272) */}
                    <div
                      className={`relative w-full h-full atm-size-card rounded-3xl p-6 overflow-hidden transition-all duration-300 flex flex-col justify-between ${
                        isCurrent
                          ? "atm-size-card-active ring-1 ring-[#38BDF8]/30"
                          : "filter brightness-90 hover:brightness-100"
                      }`}
                    >
                      {/* Figma Pic Ambient Glow */}
                      <div
                        className="absolute -right-14 -top-14 w-48 h-48 rounded-full pointer-events-none"
                        style={{
                          background: `radial-gradient(circle, ${cat.glowRgba} 0%, transparent 75%)`,
                          filter: "blur(32px)",
                        }}
                      />

                      {/* Card Top Row */}
                      <div className="relative z-10 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span
                            className="w-10 h-10 rounded-xl flex items-center justify-center border"
                            style={{
                              backgroundColor: cat.badgeBg,
                              borderColor: `${cat.accent}55`,
                              color: cat.accent,
                            }}
                          >
                            <i className={`${cat.icon} text-xl`} />
                          </span>
                          <div>
                            <span className="font-mono text-[10px] tracking-widest uppercase block" style={{ color: cat.accent }}>
                              {cat.tag}
                            </span>
                            <h3 className="font-unbounded text-base sm:text-lg font-bold text-white leading-tight">
                              {cat.title}
                            </h3>
                          </div>
                        </div>

                        <span className="font-unbounded text-xl font-bold text-white/40">
                          {String(cat.id).padStart(2, "0")}
                        </span>
                      </div>

                      {/* Middle Description */}
                      <p className="relative z-10 font-montserrat text-xs text-slate-300 leading-relaxed line-clamp-2 my-auto">
                        {cat.subtitle}
                      </p>

                      {/* Bottom Skills Pills inside this category */}
                      <div className="relative z-10 pt-3 border-t border-white/10 flex flex-wrap gap-1.5">
                        {cat.items.map((item) => (
                          <span
                            key={item}
                            className="font-montserrat text-[11px] font-medium px-3 py-1 rounded-full bg-white/[0.06] text-white border border-white/15"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center justify-center gap-6 mt-6">
              <button
                onClick={handlePrev}
                aria-label="Previous skill category"
                className="w-11 h-11 rounded-full glass-pill text-white hover:border-[#38BDF8] hover:bg-[#38BDF8]/20 flex items-center justify-center transition-all shadow-lg shadow-black/50 hover:scale-110"
              >
                <i className="ri-arrow-left-s-line text-2xl" />
              </button>

              <div className="flex items-center gap-2">
                <span className="font-unbounded text-sm font-bold text-white">
                  {String(currentIndex + 1).padStart(2, "0")}
                </span>
                <span className="text-slate-600 font-montserrat">/</span>
                <span className="font-montserrat text-xs text-slate-400">
                  {String(skillCategories.length).padStart(2, "0")}
                </span>
              </div>

              <button
                onClick={handleNext}
                aria-label="Next skill category"
                className="w-11 h-11 rounded-full glass-pill text-white hover:border-[#38BDF8] hover:bg-[#38BDF8]/20 flex items-center justify-center transition-all shadow-lg shadow-black/50 hover:scale-110"
              >
                <i className="ri-arrow-right-s-line text-2xl" />
              </button>
            </div>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {skillCategories.map((cat) => (
              <div key={cat.id} className="glass-panel !rounded-3xl p-6 flex flex-col justify-between">
                <div className="flex items-center gap-3 mb-3">
                  <span
                    className="w-10 h-10 rounded-xl flex items-center justify-center border"
                    style={{
                      backgroundColor: cat.badgeBg,
                      borderColor: `${cat.accent}55`,
                      color: cat.accent,
                    }}
                  >
                    <i className={`${cat.icon} text-xl`} />
                  </span>
                  <h3 className="font-unbounded text-base font-bold text-white">{cat.title}</h3>
                </div>
                <p className="font-montserrat text-xs text-slate-300 mb-4 leading-relaxed">{cat.subtitle}</p>
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="font-montserrat text-xs px-3 py-1 rounded-full bg-white/[0.06] text-white border border-white/15"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ══════════════════════════════════════════════════
            PART 2: FULL LIST OF SKILLS IN ONE UNIFIED PLACE
            ══════════════════════════════════════════════════ */}
        <div className="glass-panel !rounded-3xl divide-y divide-white/[0.07]">
          <div className="px-6 py-4 flex items-center justify-between">
            <span className="font-unbounded text-xs sm:text-sm font-semibold text-white">
              Complete Skills Overview
            </span>
            <span className="text-xs font-mono text-[#38BDF8]">All 6 Categories</span>
          </div>

          {skillCategories.map((cat, idx) => (
            <div
              key={cat.id}
              onClick={() => setCurrentIndex(idx)}
              className="px-6 py-4 flex flex-col md:flex-row md:items-center gap-3 md:gap-8 hover:bg-white/[0.03] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3 md:w-64 shrink-0">
                <i className={`${cat.icon} text-lg`} style={{ color: cat.accent }} />
                <span className="font-unbounded text-xs sm:text-sm font-semibold text-white">
                  {cat.title}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="font-montserrat text-xs px-3.5 py-1.5 rounded-full glass-pill text-slate-200 hover:border-[#38BDF8] hover:text-white transition-all"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
