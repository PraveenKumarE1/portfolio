import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";

interface SkillBadge {
  name: string;
  short: string;
  icon: string;
  color: string;
}

interface SkillCategoryCard {
  id: number;
  title: string;
  tag: string;
  subtitle: string;
  icon: string;
  accent: string;
  secondaryAccent: string;
  glowRgba: string;
  badgeBg: string;
  buttonText: string;
  items: SkillBadge[];
}

const skillCategories: SkillCategoryCard[] = [
  {
    id: 1,
    title: "Programming Languages",
    tag: "LANGUAGES",
    subtitle: "Core programming & query languages powering AI pipelines, backend logic, and web layouts.",
    icon: "ri-code-s-slash-line",
    accent: "#FACC15",
    secondaryAccent: "#F97316",
    glowRgba: "rgba(250, 204, 21, 0.34)",
    badgeBg: "rgba(250, 204, 21, 0.16)",
    buttonText: "#06070B",
    items: [
      { name: "Python", short: "PY", icon: "ri-terminal-box-line", color: "#FACC15" },
      { name: "Java", short: "JAVA", icon: "ri-cup-line", color: "#FB923C" },
      { name: "HTML", short: "HTML", icon: "ri-html5-line", color: "#F97316" },
      { name: "SQL", short: "SQL", icon: "ri-table-line", color: "#38BDF8" },
    ],
  },
  {
    id: 2,
    title: "Domains",
    tag: "SPECIALIZATIONS",
    subtitle: "Engineering verticals uniting intelligent systems, data insights, and full-stack web apps.",
    icon: "ri-compass-3-line",
    accent: "#38BDF8",
    secondaryAccent: "#22D3EE",
    glowRgba: "rgba(56, 189, 248, 0.36)",
    badgeBg: "rgba(56, 189, 248, 0.16)",
    buttonText: "#06070B",
    items: [
      { name: "Artificial Intelligence", short: "AI", icon: "ri-sparkling-2-line", color: "#38BDF8" },
      { name: "Data Science", short: "DS", icon: "ri-bar-chart-grouped-line", color: "#A78BFA" },
      { name: "Full-Stack Web Development", short: "WEB", icon: "ri-global-line", color: "#22D3EE" },
    ],
  },
  {
    id: 3,
    title: "Core Areas",
    tag: "CORE FOCUS",
    subtitle: "Analytical and deep learning foundations driving computer vision and predictive models.",
    icon: "ri-brain-line",
    accent: "#8B5CF6",
    secondaryAccent: "#A855F7",
    glowRgba: "rgba(139, 92, 246, 0.38)",
    badgeBg: "rgba(139, 92, 246, 0.18)",
    buttonText: "#FFFFFF",
    items: [
      { name: "AI", short: "AI", icon: "ri-robot-2-line", color: "#A78BFA" },
      { name: "ML", short: "ML", icon: "ri-brain-line", color: "#38BDF8" },
      { name: "Data Analysis", short: "DA", icon: "ri-pie-chart-2-line", color: "#FACC15" },
    ],
  },
  {
    id: 4,
    title: "Database",
    tag: "DATA STORES",
    subtitle: "Structured relational tables and high-speed NoSQL document databases for production.",
    icon: "ri-database-2-line",
    accent: "#22C55E",
    secondaryAccent: "#84CC16",
    glowRgba: "rgba(34, 197, 94, 0.34)",
    badgeBg: "rgba(34, 197, 94, 0.16)",
    buttonText: "#06070B",
    items: [
      { name: "MongoDB", short: "MDB", icon: "ri-leaf-line", color: "#22C55E" },
      { name: "MySQL", short: "MySQL", icon: "ri-database-2-line", color: "#38BDF8" },
    ],
  },
  {
    id: 5,
    title: "Frameworks",
    tag: "WEB STACK",
    subtitle: "Modern component-driven React interfaces and asynchronous Node.js backend runtimes.",
    icon: "ri-reactjs-line",
    accent: "#22D3EE",
    secondaryAccent: "#84CC16",
    glowRgba: "rgba(34, 211, 238, 0.36)",
    badgeBg: "rgba(34, 211, 238, 0.16)",
    buttonText: "#06070B",
    items: [
      { name: "Node.js", short: "NODE", icon: "ri-nodejs-line", color: "#84CC16" },
      { name: "React.js", short: "REACT", icon: "ri-reactjs-line", color: "#38BDF8" },
    ],
  },
  {
    id: 6,
    title: "Tools",
    tag: "PLATFORMS",
    subtitle: "Everyday IDEs, cloud GPU notebooks, AWS infrastructure, GitHub, and Claude AI.",
    icon: "ri-tools-line",
    accent: "#7C3AED",
    secondaryAccent: "#38BDF8",
    glowRgba: "rgba(124, 58, 237, 0.38)",
    badgeBg: "rgba(124, 58, 237, 0.18)",
    buttonText: "#FFFFFF",
    items: [
      { name: "VS Code", short: "VSC", icon: "ri-code-box-line", color: "#38BDF8" },
      { name: "Colab", short: "COLAB", icon: "ri-play-circle-line", color: "#FACC15" },
      { name: "GitHub", short: "GIT", icon: "ri-github-fill", color: "#FFFFFF" },
      { name: "AWS", short: "AWS", icon: "ri-cloud-line", color: "#FB923C" },
      { name: "Claude", short: "CLD", icon: "ri-shining-2-line", color: "#A78BFA" },
    ],
  },
];

const AUTOPLAY_INTERVAL = 2800;

export default function Skills() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewMode, setViewMode] = useState<"3d" | "grid">("3d");
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [mouseTilt, setMouseTilt] = useState<number>(0);

  // Move left to right: currentIndex steps backwards so items glide -X -> 0 -> +X
  const moveLeftToRight = useCallback(() => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : skillCategories.length - 1));
  }, []);

  const moveRightToLeft = useCallback(() => {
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
    if (diff > 40) moveLeftToRight();
    else if (diff < -40) moveRightToLeft();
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

  // Automatic Left-to-Right rotation every 2.8s
  useEffect(() => {
    if (viewMode !== "3d" || skillCategories.length <= 1) return;
    const timer = setInterval(() => {
      moveLeftToRight();
    }, AUTOPLAY_INTERVAL);
    return () => clearInterval(timer);
  }, [viewMode, moveLeftToRight]);

  const activeCategory = skillCategories[currentIndex] || skillCategories[0];

  return (
    <section id="skills" className="relative py-20 bg-[#06070B] overflow-hidden">
      {/* Dynamic Figma-Style Radial Corner Glow synced with Active Skill Color */}
      <div
        className="absolute -top-24 right-0 w-[520px] h-[520px] rounded-full pointer-events-none transition-all duration-700"
        style={{
          background: `radial-gradient(circle, ${activeCategory.glowRgba} 0%, transparent 72%)`,
          filter: "blur(85px)",
        }}
      />
      <div
        className="absolute bottom-12 left-1/2 -translate-x-1/2 w-[560px] h-[340px] rounded-full pointer-events-none transition-all duration-700"
        style={{
          background: `radial-gradient(circle, ${activeCategory.glowRgba} 0%, transparent 75%)`,
          filter: "blur(95px)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Figma-Inspired Section Header with Color-Synced CTA */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6 text-left">
          <div>
            <span
              className="text-xs font-unbounded tracking-widest uppercase block mb-2 transition-colors duration-500"
              style={{ color: activeCategory.accent }}
            >
              // 02 · SKILLS
            </span>
            <h2 className="font-unbounded text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
              My <span style={{ color: activeCategory.accent }} className="transition-colors duration-500">Skills</span>
            </h2>
            <p className="font-montserrat text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed mb-5">
              Core programming languages, AI &amp; data science domains, databases, modern web frameworks, and developer tools.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-unbounded text-xs font-semibold transition-all duration-500 shadow-lg hover:scale-105"
              style={{
                backgroundColor: activeCategory.accent,
                color: activeCategory.buttonText,
                boxShadow: `0 6px 26px ${activeCategory.glowRgba}`,
              }}
            >
              <span>contact me</span>
              <i className="ri-send-plane-line" />
            </a>
          </div>

          <div className="flex items-center gap-3 self-start md:self-end">
            <div className="flex items-center gap-2 glass-pill p-1 rounded-full">
              <button
                onClick={() => setViewMode("3d")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-montserrat transition-all ${
                  viewMode === "3d"
                    ? "text-white shadow-md"
                    : "text-slate-400 hover:text-white"
                }`}
                style={
                  viewMode === "3d"
                    ? { backgroundColor: activeCategory.accent, color: activeCategory.buttonText }
                    : undefined
                }
              >
                <i className="ri-compass-3-line" />
                <span>3D Carousel</span>
              </button>
              <button
                onClick={() => setViewMode("grid")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-montserrat transition-all ${
                  viewMode === "grid"
                    ? "text-white shadow-md"
                    : "text-slate-400 hover:text-white"
                }`}
                style={
                  viewMode === "grid"
                    ? { backgroundColor: activeCategory.accent, color: activeCategory.buttonText }
                    : undefined
                }
              >
                <i className="ri-grid-fill" />
                <span>Grid View</span>
              </button>
            </div>
          </div>
        </div>

        {/* ══════════════════════════════════════════════════
            PART 1: LEFT-TO-RIGHT 3D ORBITAL SKILL ROTATION (Figma Visuals + ATM Size)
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
            {/* Subtle Orbital Ring Backdrop behind the 3D rotating arc */}
            <div className="relative w-full h-[335px] sm:h-[365px] flex items-center justify-center overflow-visible" style={{ perspective: "1300px" }}>
              <div
                className="absolute w-[680px] h-[280px] rounded-[100%] border border-white/[0.07] pointer-events-none top-10 hidden md:block"
                style={{
                  boxShadow: `0 0 50px ${activeCategory.glowRgba}`,
                }}
              />

              {skillCategories.map((cat, idx) => {
                const offset = idx - currentIndex;
                const total = skillCategories.length;

                let wrappedOffset = offset;
                if (wrappedOffset > total / 2) wrappedOffset -= total;
                if (wrappedOffset < -total / 2) wrappedOffset += total;

                const isCurrent = wrappedOffset === 0;
                const isVisible = Math.abs(wrappedOffset) <= 3;
                if (!isVisible) return null;

                // Arched 3D orbital curve rotating Left -> Right
                const translateX = wrappedOffset * 265;
                const translateY = Math.abs(wrappedOffset) * 18;
                const translateZ = -Math.abs(wrappedOffset) * 165;
                const rotateY = wrappedOffset * -26;
                const rotateZ = wrappedOffset * 4;
                const scale = Math.max(0.72, 1 - Math.abs(wrappedOffset) * 0.12);
                const opacity = Math.max(0.22, 1 - Math.abs(wrappedOffset) * 0.25);
                const zIndex = 50 - Math.abs(wrappedOffset) * 10;

                return (
                  <motion.div
                    key={cat.id}
                    onClick={() => {
                      if (!isCurrent) setCurrentIndex(idx);
                    }}
                    animate={{
                      x: translateX,
                      y: translateY,
                      z: translateZ,
                      rotateY: rotateY + mouseTilt,
                      rotateZ,
                      scale,
                      opacity,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 230,
                      damping: 25,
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
                    {/* Figma-Styled Skill Card (ATM Size 430x272) */}
                    <div
                      className="relative w-full h-full rounded-3xl p-6 overflow-hidden transition-all duration-300 flex flex-col justify-between backdrop-blur-2xl"
                      style={{
                        background: `linear-gradient(145deg, rgba(14,16,24,0.92) 0%, rgba(8,9,13,0.96) 60%, ${cat.badgeBg} 100%)`,
                        border: isCurrent ? `1.5px solid ${cat.accent}95` : "1px solid rgba(255,255,255,0.12)",
                        boxShadow: isCurrent
                          ? `0 24px 60px rgba(0,0,0,0.92), 0 0 42px ${cat.glowRgba}`
                          : "0 18px 40px rgba(0,0,0,0.85)",
                      }}
                    >
                      {/* Vibrant Top-Right Radial Glow (Figma Pic Style) */}
                      <div
                        className="absolute -right-12 -top-12 w-48 h-48 rounded-full pointer-events-none"
                        style={{
                          background: `radial-gradient(circle, ${cat.glowRgba} 0%, transparent 72%)`,
                          filter: "blur(28px)",
                        }}
                      />

                      {/* Card Top Row: Large Glowing Emblem + Category Title */}
                      <div className="relative z-10 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3.5">
                          <div
                            className="w-12 h-12 rounded-2xl flex items-center justify-center border shadow-lg shrink-0"
                            style={{
                              backgroundColor: cat.badgeBg,
                              borderColor: `${cat.accent}70`,
                              color: cat.accent,
                              boxShadow: `0 0 24px ${cat.glowRgba}`,
                            }}
                          >
                            <i className={`${cat.icon} text-2xl`} />
                          </div>
                          <div>
                            <span
                              className="font-mono text-[10px] tracking-widest uppercase block font-semibold"
                              style={{ color: cat.accent }}
                            >
                              {cat.tag}
                            </span>
                            <h3 className="font-unbounded text-base sm:text-lg font-bold text-white leading-tight">
                              {cat.title}
                            </h3>
                          </div>
                        </div>

                        <span className="font-unbounded text-xl font-bold text-white/30">
                          {String(cat.id).padStart(2, "0")}
                        </span>
                      </div>

                      {/* Middle: Concise Category Overview */}
                      <p className="relative z-10 font-montserrat text-xs text-slate-300 leading-relaxed line-clamp-2 my-auto">
                        {cat.subtitle}
                      </p>

                      {/* Bottom: Vibrant Colored Figma Skill Icon Badges */}
                      <div className="relative z-10 pt-3 border-t border-white/10 flex flex-wrap gap-2">
                        {cat.items.map((item) => (
                          <span
                            key={item.name}
                            className="inline-flex items-center gap-1.5 font-montserrat text-[11px] font-semibold px-3 py-1 rounded-full bg-[#06070B]/80 border text-white"
                            style={{
                              borderColor: `${item.color}55`,
                              boxShadow: `0 0 12px ${item.color}20`,
                            }}
                          >
                            <i className={item.icon} style={{ color: item.color }} />
                            <span>{item.name}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center justify-center gap-6 mt-4">
              <button
                onClick={moveLeftToRight}
                aria-label="Rotate skills left to right"
                className="w-11 h-11 rounded-full glass-pill text-white hover:scale-110 flex items-center justify-center transition-all shadow-lg shadow-black/50"
                style={{ borderColor: `${activeCategory.accent}55` }}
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
                onClick={moveRightToLeft}
                aria-label="Next skill category"
                className="w-11 h-11 rounded-full glass-pill text-white hover:scale-110 flex items-center justify-center transition-all shadow-lg shadow-black/50"
                style={{ borderColor: `${activeCategory.accent}55` }}
              >
                <i className="ri-arrow-right-s-line text-2xl" />
              </button>
            </div>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {skillCategories.map((cat) => (
              <div
                key={cat.id}
                className="glass-panel !rounded-3xl p-6 flex flex-col justify-between"
                style={{ borderColor: `${cat.accent}45` }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <span
                    className="w-10 h-10 rounded-xl flex items-center justify-center border"
                    style={{
                      backgroundColor: cat.badgeBg,
                      borderColor: `${cat.accent}60`,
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
                      key={item.name}
                      className="inline-flex items-center gap-1.5 font-montserrat text-xs px-3 py-1 rounded-full bg-[#06070B]/70 text-white border"
                      style={{ borderColor: `${item.color}50` }}
                    >
                      <i className={item.icon} style={{ color: item.color }} />
                      <span>{item.name}</span>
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
              Complete Skills List
            </span>
            <span className="text-xs font-mono transition-colors duration-500" style={{ color: activeCategory.accent }}>
              All 6 Categories
            </span>
          </div>

          {skillCategories.map((cat, idx) => {
            const isActiveRow = idx === currentIndex;
            return (
              <div
                key={cat.id}
                onClick={() => setCurrentIndex(idx)}
                className={`px-6 py-4 flex flex-col md:flex-row md:items-center gap-3 md:gap-8 transition-colors cursor-pointer ${
                  isActiveRow ? "bg-white/[0.04]" : "hover:bg-white/[0.025]"
                }`}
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
                      key={item.name}
                      className="inline-flex items-center gap-1.5 font-montserrat text-xs px-3.5 py-1.5 rounded-full glass-pill text-slate-100 transition-all"
                      style={{
                        borderColor: isActiveRow ? `${item.color}65` : "rgba(255,255,255,0.12)",
                      }}
                    >
                      <i className={item.icon} style={{ color: item.color }} />
                      <span>{item.name}</span>
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
