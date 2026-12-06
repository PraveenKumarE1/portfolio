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
    glowRgba: "rgba(250, 204, 21, 0.36)",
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
    glowRgba: "rgba(56, 189, 248, 0.38)",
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
    glowRgba: "rgba(139, 92, 246, 0.40)",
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
    glowRgba: "rgba(34, 197, 94, 0.36)",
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
    glowRgba: "rgba(34, 211, 238, 0.38)",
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
    glowRgba: "rgba(168, 85, 247, 0.38)",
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

const PANEL_ROTATE_INTERVAL = 4800; // Left-to-right slit transition
const SKILL_ORBIT_INTERVAL = 1900; // Left-to-right orbital badge step inside active panel

export default function Skills() {
  const [activePanelIndex, setActivePanelIndex] = useState(0);
  const [activeSkillIndex, setActiveSkillIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const activePanel = skillCategories[activePanelIndex] || skillCategories[0];

  // Move left to right across narrow slits
  const stepPanelLeftToRight = useCallback(() => {
    setActivePanelIndex((prev) => (prev > 0 ? prev - 1 : skillCategories.length - 1));
    setActiveSkillIndex(0);
  }, []);

  // Move left to right along the orbital ring inside the expanded slit
  const stepSkillLeftToRight = useCallback(() => {
    setActiveSkillIndex((prev) => {
      const len = activePanel.items.length;
      return prev > 0 ? prev - 1 : len - 1;
    });
  }, [activePanel.items.length]);

  useEffect(() => {
    if (isPaused) return;
    const panelTimer = setInterval(stepPanelLeftToRight, PANEL_ROTATE_INTERVAL);
    return () => clearInterval(panelTimer);
  }, [isPaused, stepPanelLeftToRight]);

  useEffect(() => {
    if (isPaused || activePanel.items.length <= 1) return;
    const skillTimer = setInterval(stepSkillLeftToRight, SKILL_ORBIT_INTERVAL);
    return () => clearInterval(skillTimer);
  }, [isPaused, activePanel.items.length, stepSkillLeftToRight]);

  const activeSkill = activePanel.items[activeSkillIndex % activePanel.items.length] || activePanel.items[0];
  const orbitRadius = 112;

  return (
    <section id="skills" className="relative py-20 bg-[#06070B] overflow-hidden">
      {/* Dynamic Figma-Pic Ambient Radial Glow */}
      <div
        className="absolute -top-20 right-0 w-[520px] h-[520px] rounded-full pointer-events-none transition-all duration-700"
        style={{
          background: `radial-gradient(circle, ${activePanel.glowRgba} 0%, transparent 72%)`,
          filter: "blur(85px)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Clean Section Header */}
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
            PART 1: EXPANDING NARROW-SLIT HORIZONTAL GALLERY (pin.it/1zGC5KC4M)
                    WITH FIGMA ROTATING SKILL WHEEL INSIDE EXPANDED SLIT
            ═══════════════════════════════════════════════════════════════════════ */}
        <div
          className="flex flex-col md:flex-row gap-3 mb-10 select-none"
          onDoubleClick={(e) => {
            e.stopPropagation();
            setIsPaused((prev) => !prev);
          }}
        >
          {skillCategories.map((panel, idx) => {
            const isExpanded = idx === activePanelIndex;

            return (
              <motion.div
                key={panel.id}
                layout
                onClick={() => {
                  if (!isExpanded) {
                    setActivePanelIndex(idx);
                    setActiveSkillIndex(0);
                  }
                }}
                transition={{ layout: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }}
                style={{
                  background: isExpanded
                    ? `linear-gradient(145deg, rgba(14,16,24,0.94) 0%, rgba(6,7,11,0.98) 65%, ${panel.badgeBg} 100%)`
                    : "rgba(11, 13, 20, 0.85)",
                  borderColor: isExpanded ? `${panel.accent}90` : "rgba(255,255,255,0.1)",
                  boxShadow: isExpanded
                    ? `0 22px 55px rgba(0,0,0,0.9), 0 0 40px ${panel.glowRgba}`
                    : "0 10px 25px rgba(0,0,0,0.6)",
                }}
                className={`relative rounded-3xl border overflow-hidden transition-colors duration-300 ${
                  isExpanded
                    ? "md:flex-[5.5] min-h-[340px] sm:min-h-[370px] cursor-grab"
                    : "md:flex-[0.65] h-16 md:h-[370px] cursor-pointer hover:border-white/25"
                }`}
              >
                {!isExpanded ? (
                  /* ── NARROW SLIT STATE (Expands on Click) ── */
                  <div className="w-full h-full px-5 md:px-2 md:py-6 flex md:flex-col items-center justify-between">
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center border shrink-0"
                      style={{
                        backgroundColor: panel.badgeBg,
                        borderColor: `${panel.accent}60`,
                        color: panel.accent,
                      }}
                    >
                      <i className={`${panel.icon} text-lg`} />
                    </div>

                    <span className="font-unbounded text-xs font-semibold tracking-wider text-slate-300 md:[writing-mode:vertical-rl] md:rotate-180 truncate">
                      {panel.title}
                    </span>

                    <span
                      className="text-[10px] font-mono px-2 py-0.5 rounded-full font-semibold shrink-0"
                      style={{
                        backgroundColor: panel.badgeBg,
                        color: panel.accent,
                      }}
                    >
                      {String(panel.items.length).padStart(2, "0")}
                    </span>
                  </div>
                ) : (
                  /* ── EXPANDED FULL PANEL WITH FIGMA ROTATING ORBITAL SKILL WHEEL ── */
                  <div className="relative w-full h-full p-6 sm:p-8 flex flex-col lg:flex-row items-center justify-between gap-6">
                    {/* Top-right vibrant Figma glow inside expanded panel */}
                    <div
                      className="absolute -right-14 -top-14 w-56 h-56 rounded-full pointer-events-none"
                      style={{
                        background: `radial-gradient(circle, ${panel.glowRgba} 0%, transparent 72%)`,
                        filter: "blur(36px)",
                      }}
                    />

                    {/* Left Side Inside Expanded Slit: Category Title, Desc, All Colored Skill Pills */}
                    <div className="relative z-10 flex-1 text-left">
                      <span
                        className="font-mono text-[10px] tracking-widest uppercase block mb-1 font-semibold"
                        style={{ color: panel.accent }}
                      >
                        {panel.tag}
                      </span>
                      <h3 className="font-unbounded text-2xl sm:text-3xl font-bold text-white mb-2">
                        {panel.title}
                      </h3>
                      <p className="font-montserrat text-xs sm:text-sm text-slate-300 leading-relaxed mb-5 max-w-md">
                        {panel.subtitle}
                      </p>

                      {/* Clickable Colored Skill Pills */}
                      <div className="flex flex-wrap gap-2">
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

                    {/* Right/Bottom Inside Expanded Slit: Figma Orbital Rotating Arc */}
                    <div className="relative w-[260px] sm:w-[290px] h-[220px] sm:h-[245px] shrink-0 overflow-hidden flex items-end justify-center">
                      <div
                        className="relative w-[240px] h-[240px] translate-y-[68px] rounded-full border border-white/15 flex items-center justify-center"
                        style={{
                          background: `radial-gradient(circle at 50% 20%, ${panel.badgeBg} 0%, rgba(6,7,11,0.85) 70%)`,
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
                                scale: isCurr ? 1.25 : 0.84,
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
                        <div className="relative z-20 -translate-y-[44px] text-center px-3">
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
              </motion.div>
            );
          })}
        </div>

        {isPaused && (
          <div className="flex justify-center -mt-6 mb-8">
            <span className="text-[11px] font-mono px-3 py-1 rounded-full glass-pill text-[#38BDF8] border-[#38BDF8]/40">
              Paused · Double-click any panel to continue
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
