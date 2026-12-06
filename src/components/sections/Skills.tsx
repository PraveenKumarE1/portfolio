import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface SkillBadge {
  name: string;
  short: string;
  icon: string;
  color: string;
}

interface SkillCategoryPanel {
  id: number;
  title: string;
  tag: string;
  subtitle: string;
  icon: string;
  accent: string;
  glowRgba: string;
  sheenGradient: string;
  badgeBg: string;
  buttonText: string;
  items: SkillBadge[];
}

const skillCategories: SkillCategoryPanel[] = [
  {
    id: 1,
    title: "Programming Languages",
    tag: "LANGUAGES",
    subtitle: "Core programming & query languages powering AI pipelines, backend services, and web UI.",
    icon: "ri-code-s-slash-line",
    accent: "#FACC15",
    glowRgba: "rgba(250, 204, 21, 0.34)",
    sheenGradient: "linear-gradient(160deg, rgba(250,204,21,0.16) 0%, rgba(12,13,18,0.92) 45%, rgba(250,204,21,0.22) 100%)",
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
    tag: "DOMAINS",
    subtitle: "Engineering verticals combining intelligent systems, data insights, and full-stack web apps.",
    icon: "ri-compass-3-line",
    accent: "#38BDF8",
    glowRgba: "rgba(56, 189, 248, 0.36)",
    sheenGradient: "linear-gradient(160deg, rgba(56,189,248,0.18) 0%, rgba(12,13,18,0.92) 48%, rgba(56,189,248,0.24) 100%)",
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
    tag: "CORE AREAS",
    subtitle: "Analytical and deep learning foundations driving computer vision and predictive models.",
    icon: "ri-brain-line",
    accent: "#8B5CF6",
    glowRgba: "rgba(139, 92, 246, 0.38)",
    sheenGradient: "linear-gradient(160deg, rgba(139,92,246,0.2) 0%, rgba(12,13,18,0.92) 48%, rgba(139,92,246,0.25) 100%)",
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
    tag: "DATABASE",
    subtitle: "Structured relational tables and high-speed NoSQL document databases for production.",
    icon: "ri-database-2-line",
    accent: "#22C55E",
    glowRgba: "rgba(34, 197, 94, 0.34)",
    sheenGradient: "linear-gradient(160deg, rgba(34,197,94,0.18) 0%, rgba(12,13,18,0.92) 48%, rgba(34,197,94,0.22) 100%)",
    badgeBg: "rgba(34, 197, 94, 0.16)",
    buttonText: "#06070B",
    items: [
      { name: "MongoDB", short: "MDB", icon: "ri-leaf-line", color: "#22C55E" },
      { name: "MySQL", short: "SQL", icon: "ri-database-2-line", color: "#38BDF8" },
    ],
  },
  {
    id: 5,
    title: "Frameworks",
    tag: "FRAMEWORKS",
    subtitle: "Component-driven React interfaces and asynchronous Node.js backend runtimes.",
    icon: "ri-reactjs-line",
    accent: "#22D3EE",
    glowRgba: "rgba(34, 211, 238, 0.36)",
    sheenGradient: "linear-gradient(160deg, rgba(34,211,238,0.18) 0%, rgba(12,13,18,0.92) 48%, rgba(34,211,238,0.24) 100%)",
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
    tag: "TOOLS",
    subtitle: "Everyday IDEs, cloud GPU notebooks, AWS infrastructure, GitHub, and Claude AI.",
    icon: "ri-tools-line",
    accent: "#A855F7",
    glowRgba: "rgba(168, 85, 247, 0.36)",
    sheenGradient: "linear-gradient(160deg, rgba(168,85,247,0.2) 0%, rgba(12,13,18,0.92) 48%, rgba(168,85,247,0.24) 100%)",
    badgeBg: "rgba(168, 85, 247, 0.18)",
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

const PANEL_ROTATE_INTERVAL = 3200; // Auto-sweeps smoothly Left -> Right (0 -> 1 -> 2 -> 3 -> 4 -> 5)
const SKILL_ORBIT_INTERVAL = 1800; // Rotates active skill icon inside expanded slit

export default function Skills() {
  const [activePanelIndex, setActivePanelIndex] = useState(0);
  const [activeSkillIndex, setActiveSkillIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const activePanel = skillCategories[activePanelIndex] || skillCategories[0];

  // Auto-sweep cleanly Left -> Right (0 -> 1 -> 2 -> 3 -> 4 -> 5 -> 0)
  const stepPanelLeftToRight = useCallback(() => {
    setActivePanelIndex((prev) => (prev + 1) % skillCategories.length);
    setActiveSkillIndex(0);
  }, []);

  const stepSkillOrbit = useCallback(() => {
    setActiveSkillIndex((prev) => (prev + 1) % activePanel.items.length);
  }, [activePanel.items.length]);

  useEffect(() => {
    if (isPaused) return;
    const panelTimer = setInterval(stepPanelLeftToRight, PANEL_ROTATE_INTERVAL);
    return () => clearInterval(panelTimer);
  }, [isPaused, stepPanelLeftToRight]);

  useEffect(() => {
    if (isPaused || activePanel.items.length <= 1) return;
    const skillTimer = setInterval(stepSkillOrbit, SKILL_ORBIT_INTERVAL);
    return () => clearInterval(skillTimer);
  }, [isPaused, activePanel.items.length, stepSkillOrbit]);

  const activeSkill = activePanel.items[activeSkillIndex % activePanel.items.length] || activePanel.items[0];
  const orbitRadius = 110;

  return (
    <section id="skills" className="relative py-20 bg-transparent overflow-hidden">
      {/* Dynamic Figma-Pic Ambient Radial Glow */}
      <div
        className="absolute -top-20 right-0 w-[520px] h-[520px] rounded-full pointer-events-none transition-all duration-700"
        style={{
          background: `radial-gradient(circle, ${activePanel.glowRgba} 0%, transparent 72%)`,
          filter: "blur(85px)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Clean Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4 text-left">
          <div>
            <span
              className="text-xs font-unbounded tracking-widest uppercase block mb-2 transition-colors duration-500"
              style={{ color: activePanel.accent }}
            >
              // 02 · SKILLS
            </span>
            <h2 className="font-unbounded text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              My{" "}
              <span className="transition-colors duration-500" style={{ color: activePanel.accent }}>
                Skills
              </span>
            </h2>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-unbounded text-xs font-semibold transition-all duration-500 shadow-lg hover:scale-105 self-start md:self-auto"
            style={{
              backgroundColor: activePanel.accent,
              color: activePanel.buttonText,
              boxShadow: `0 6px 26px ${activePanel.glowRgba}`,
            }}
          >
            <span>contact me</span>
            <i className="ri-send-plane-line" />
          </a>
        </div>

        {/* ═══════════════════════════════════════════════════════════════════════
            PART 1: FEY-STYLE SMOOTH HORIZONTAL EXPANDING SLITS (pin.it/12Op9wVim)
                    WITH HOVER + CLICK + LEFT->RIGHT SWEEP + DOUBLE-CLICK PAUSE
            ═══════════════════════════════════════════════════════════════════════ */}
        <div
          className="flex flex-col md:flex-row gap-3 mb-10 select-none md:h-[370px]"
          onDoubleClick={(e) => {
            e.stopPropagation();
            setIsPaused((prev) => !prev);
          }}
        >
          {skillCategories.map((panel, idx) => {
            const isExpanded = idx === activePanelIndex;

            return (
              <div
                key={panel.id}
                onMouseEnter={() => {
                  if (!isPaused && idx !== activePanelIndex) {
                    setActivePanelIndex(idx);
                    setActiveSkillIndex(0);
                  }
                }}
                onClick={() => {
                  if (idx !== activePanelIndex) {
                    setActivePanelIndex(idx);
                    setActiveSkillIndex(0);
                  }
                }}
                style={{
                  flex: isExpanded ? "5.4 1 0%" : "0.72 1 0%",
                  background: isExpanded
                    ? panel.sheenGradient
                    : "linear-gradient(180deg, rgba(24,26,34,0.88) 0%, rgba(10,11,16,0.96) 55%, rgba(255,255,255,0.06) 100%)",
                  borderColor: isExpanded ? `${panel.accent}88` : "rgba(255,255,255,0.12)",
                  boxShadow: isExpanded
                    ? `0 22px 55px rgba(0,0,0,0.9), 0 0 38px ${panel.glowRgba}`
                    : "0 10px 25px rgba(0,0,0,0.65)",
                }}
                className={`relative rounded-2xl border overflow-hidden transition-[flex-grow,flex,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isExpanded
                    ? "min-h-[340px] md:min-h-0 md:h-full cursor-grab"
                    : "h-16 md:h-full cursor-pointer hover:border-white/30"
                }`}
              >
                {/* Specular Metallic Vertical Highlight Line (Fey Slit Signature) */}
                <div
                  className="absolute inset-0 pointer-events-none opacity-45"
                  style={{
                    background: isExpanded
                      ? "radial-gradient(circle at 85% 88%, rgba(255,255,255,0.14) 0%, transparent 45%)"
                      : "linear-gradient(180deg, rgba(255,255,255,0.08) 0%, transparent 35%, rgba(255,255,255,0.14) 100%)",
                  }}
                />

                {!isExpanded ? (
                  /* ── COLLAPSED NARROW METALLIC SLIT ── */
                  <div className="relative z-10 w-full h-full px-5 md:px-0 md:py-6 flex md:flex-col items-center justify-between">
                    <span className="font-montserrat text-xs font-medium tracking-wider text-slate-200 md:[writing-mode:vertical-rl] md:rotate-180 truncate">
                      {panel.title}
                    </span>

                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center border shrink-0 transition-transform duration-300"
                      style={{
                        backgroundColor: "rgba(6,7,11,0.65)",
                        borderColor: `${panel.accent}55`,
                        color: panel.accent,
                      }}
                    >
                      <i className={`${panel.icon} text-base`} />
                    </div>
                  </div>
                ) : (
                  /* ── EXPANDED FEY + FIGMA PANEL ── */
                  <div className="relative z-10 w-full h-full p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6">
                    {/* Left Content */}
                    <div className="flex-1 text-left flex flex-col justify-between h-full">
                      <div>
                        <span
                          className="font-mono text-[10px] tracking-widest uppercase block mb-1.5 font-semibold"
                          style={{ color: panel.accent }}
                        >
                          {panel.tag}
                        </span>
                        <h3 className="font-unbounded text-2xl sm:text-3xl font-bold text-white mb-2">
                          {panel.title}
                        </h3>
                        <p className="font-montserrat text-xs sm:text-sm text-slate-300 leading-relaxed max-w-md">
                          {panel.subtitle}
                        </p>
                      </div>

                      {/* Interactive Colored Skill Badges */}
                      <div className="flex flex-wrap gap-2 mt-4">
                        {panel.items.map((item, itemIdx) => {
                          const isItemActive = itemIdx === activeSkillIndex % panel.items.length;
                          return (
                            <button
                              key={item.name}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveSkillIndex(itemIdx);
                              }}
                              className="inline-flex items-center gap-1.5 font-montserrat text-xs font-semibold px-3.5 py-1.5 rounded-full transition-all cursor-pointer"
                              style={
                                isItemActive
                                  ? {
                                      backgroundColor: item.color,
                                      color: "#06070B",
                                      boxShadow: `0 0 18px ${item.color}65`,
                                    }
                                  : {
                                      backgroundColor: "rgba(6,7,11,0.8)",
                                      color: "#FFFFFF",
                                      border: `1px solid ${item.color}55`,
                                    }
                              }
                            >
                              <i
                                className={item.icon}
                                style={{ color: isItemActive ? "#06070B" : item.color }}
                              />
                              <span>{item.name}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Right Side: Figma Rotating Orbital Skill Arc */}
                    <div className="relative w-[250px] sm:w-[280px] h-[220px] sm:h-[245px] shrink-0 overflow-hidden flex items-end justify-center">
                      <div
                        className="relative w-[236px] h-[236px] translate-y-[66px] rounded-full border border-white/15 flex items-center justify-center"
                        style={{
                          background: `radial-gradient(circle at 50% 20%, ${panel.badgeBg} 0%, rgba(6,7,11,0.88) 70%)`,
                          boxShadow: `0 0 40px ${panel.glowRgba}`,
                        }}
                      >
                        {panel.items.map((item, itemIdx) => {
                          const total = panel.items.length;
                          const curr = activeSkillIndex % total;
                          let offset = itemIdx - curr;
                          if (offset > total / 2) offset -= total;
                          if (offset < -total / 2) offset += total;

                          const isCurr = offset === 0;
                          const angleStep = total === 2 ? 52 : total === 3 ? 44 : 36;
                          const angleRad = ((offset * angleStep) * Math.PI) / 180;
                          const x = Math.sin(angleRad) * orbitRadius;
                          const y = -Math.cos(angleRad) * orbitRadius;

                          return (
                            <motion.button
                              key={item.name}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveSkillIndex(itemIdx);
                              }}
                              animate={{
                                x,
                                y,
                                scale: isCurr ? 1.24 : 0.84,
                                opacity: isCurr ? 1 : 0.5,
                              }}
                              transition={{ type: "spring", stiffness: 230, damping: 22 }}
                              style={{
                                position: "absolute",
                                zIndex: isCurr ? 25 : 15,
                                borderColor: isCurr ? item.color : "rgba(255,255,255,0.18)",
                                boxShadow: isCurr ? `0 0 24px ${item.color}80` : "none",
                              }}
                              className="w-11 h-11 rounded-xl bg-[#0B0D14] border flex flex-col items-center justify-center cursor-pointer"
                            >
                              <i className={`${item.icon} text-base`} style={{ color: item.color }} />
                              <span className="text-[7px] font-mono font-bold uppercase text-slate-200">
                                {item.short}
                              </span>
                            </motion.button>
                          );
                        })}

                        {/* Center Glowing Active Skill Emblem */}
                        <div className="relative z-20 -translate-y-[42px] text-center px-3">
                          <AnimatePresence mode="wait">
                            <motion.div
                              key={activeSkill.name}
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -6 }}
                              transition={{ duration: 0.2 }}
                              className="flex flex-col items-center"
                            >
                              <div
                                className="w-11 h-11 rounded-xl flex items-center justify-center border mb-1.5"
                                style={{
                                  backgroundColor: `${activeSkill.color}20`,
                                  borderColor: `${activeSkill.color}80`,
                                  boxShadow: `0 0 24px ${activeSkill.color}55`,
                                }}
                              >
                                <i className={`${activeSkill.icon} text-2xl`} style={{ color: activeSkill.color }} />
                              </div>
                              <span className="font-unbounded text-xs font-bold text-white leading-tight line-clamp-1">
                                {activeSkill.name}
                              </span>
                            </motion.div>
                          </AnimatePresence>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {isPaused && (
          <div className="flex justify-center -mt-6 mb-8">
            <span className="text-[11px] font-mono px-3 py-1 rounded-full glass-pill text-[#38BDF8] border-[#38BDF8]/40">
              Paused · Double-click any slide to continue
            </span>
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
            <span className="text-xs font-mono transition-colors duration-500" style={{ color: activePanel.accent }}>
              All 6 Categories
            </span>
          </div>

          {skillCategories.map((cat, idx) => {
            const isActiveRow = idx === activePanelIndex;
            return (
              <div
                key={cat.id}
                onClick={() => {
                  setActivePanelIndex(idx);
                  setActiveSkillIndex(0);
                }}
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
