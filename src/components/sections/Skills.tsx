import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface SkillNode {
  id: string;
  name: string;
  short: string;
  category: string;
  categoryKey: "languages" | "domains" | "core" | "database" | "frameworks" | "tools";
  icon: string;
  desc: string;
}

const allSkills: SkillNode[] = [
  // Programming Languages
  {
    id: "python",
    name: "Python",
    short: "PY",
    category: "Programming Language",
    categoryKey: "languages",
    icon: "ri-terminal-box-line",
    desc: "Primary language for AI, computer vision, deep learning pipelines, and data automation.",
  },
  {
    id: "java",
    name: "Java",
    short: "JAVA",
    category: "Programming Language",
    categoryKey: "languages",
    icon: "ri-cup-line",
    desc: "Object-oriented software engineering, clean design patterns, and algorithmic problem solving.",
  },
  {
    id: "html",
    name: "HTML",
    short: "HTML",
    category: "Programming Language",
    categoryKey: "languages",
    icon: "ri-html5-line",
    desc: "Semantic markup, structured web foundations, and accessible modern interfaces.",
  },
  {
    id: "sql",
    name: "SQL",
    short: "SQL",
    category: "Programming Language",
    categoryKey: "languages",
    icon: "ri-table-line",
    desc: "Relational database querying, structured aggregations, joins, and schema design.",
  },
  // Domains
  {
    id: "ai-domain",
    name: "Artificial Intelligence",
    short: "AI",
    category: "Domain",
    categoryKey: "domains",
    icon: "ri-sparkling-2-line",
    desc: "Designing intelligent autonomous systems, vision pipelines, and cognitive architectures.",
  },
  {
    id: "ds-domain",
    name: "Data Science",
    short: "DS",
    category: "Domain",
    categoryKey: "domains",
    icon: "ri-bar-chart-grouped-line",
    desc: "Extracting actionable patterns through statistical modeling, experimentation, and visualization.",
  },
  {
    id: "fullstack-domain",
    name: "Full-Stack Web Development",
    short: "WEB",
    category: "Domain",
    categoryKey: "domains",
    icon: "ri-global-line",
    desc: "Building complete web products from responsive React UIs to Node/API & database layers.",
  },
  // Core Areas
  {
    id: "core-ai",
    name: "AI",
    short: "AI",
    category: "Core Area",
    categoryKey: "core",
    icon: "ri-robot-2-line",
    desc: "Generative AI assistants, multi-agent systems, and real-time computer vision models.",
  },
  {
    id: "core-ml",
    name: "ML",
    short: "ML",
    category: "Core Area",
    categoryKey: "core",
    icon: "ri-brain-line",
    desc: "Predictive classification, regression, PyTorch CNNs, and Scikit-learn validation workflows.",
  },
  {
    id: "core-da",
    name: "Data Analysis",
    short: "DA",
    category: "Core Area",
    categoryKey: "core",
    icon: "ri-pie-chart-2-line",
    desc: "Exploratory data analysis (EDA), dataset cleaning, feature engineering, and metrics insights.",
  },
  // Database
  {
    id: "mongodb",
    name: "MongoDB",
    short: "MDB",
    category: "Database",
    categoryKey: "database",
    icon: "ri-leaf-line",
    desc: "Flexible NoSQL document databases for high-speed modern web and AI applications.",
  },
  {
    id: "mysql",
    name: "MySQL",
    short: "MySQL",
    category: "Database",
    categoryKey: "database",
    icon: "ri-database-2-line",
    desc: "Reliable relational database management, normalized schemas, and structured persistence.",
  },
  // Frameworks
  {
    id: "nodejs",
    name: "Node.js",
    short: "NODE",
    category: "Framework",
    categoryKey: "frameworks",
    icon: "ri-nodejs-line",
    desc: "Asynchronous JavaScript runtime powering scalable REST APIs and webhook backends.",
  },
  {
    id: "reactjs",
    name: "React.js",
    short: "REACT",
    category: "Framework",
    categoryKey: "frameworks",
    icon: "ri-reactjs-line",
    desc: "Interactive component-based UI engineering with hooks, state, and smooth motion.",
  },
  // Tools
  {
    id: "vscode",
    name: "VS Code",
    short: "VSC",
    category: "Tool",
    categoryKey: "tools",
    icon: "ri-code-box-line",
    desc: "Primary engineering IDE configured for TypeScript, Python, AI tooling, and rapid shipping.",
  },
  {
    id: "colab",
    name: "Colab",
    short: "COLAB",
    category: "Tool",
    categoryKey: "tools",
    icon: "ri-play-circle-line",
    desc: "Google Colab cloud GPU notebooks for neural network training and model experimentation.",
  },
  {
    id: "github",
    name: "GitHub",
    short: "GIT",
    category: "Tool",
    categoryKey: "tools",
    icon: "ri-github-fill",
    desc: "Version control, open-source repositories, n8n workflow triggers, and GitHub Pages.",
  },
  {
    id: "aws",
    name: "AWS",
    short: "AWS",
    category: "Tool",
    categoryKey: "tools",
    icon: "ri-cloud-line",
    desc: "Cloud computing infrastructure, storage, and scalable application deployment.",
  },
  {
    id: "claude",
    name: "Claude",
    short: "CLAUDE",
    category: "Tool",
    categoryKey: "tools",
    icon: "ri-shining-2-line",
    desc: "Anthropic AI collaborator for architecture synthesis, code review, and agentic workflows.",
  },
];

const categoryMeta = [
  { key: "all", label: "All Skills" },
  { key: "languages", label: "Programming Languages" },
  { key: "domains", label: "Domains" },
  { key: "core", label: "Core Areas" },
  { key: "database", label: "Database" },
  { key: "frameworks", label: "Frameworks" },
  { key: "tools", label: "Tools" },
] as const;

const ROTATION_INTERVAL = 2400; // smooth 2.4s rotation

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof categoryMeta)[number]["key"]>("all");
  const [activeIndex, setActiveIndex] = useState(0);
  const [isRotating, setIsRotating] = useState(true);
  const [showAllMatrix, setShowAllMatrix] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 640 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const visibleSkills =
    selectedCategory === "all"
      ? allSkills
      : allSkills.filter((s) => s.categoryKey === selectedCategory);

  useEffect(() => {
    setActiveIndex(0);
  }, [selectedCategory]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % visibleSkills.length);
  }, [visibleSkills.length]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + visibleSkills.length) % visibleSkills.length);
  }, [visibleSkills.length]);

  // Continuous automatic orbital rotation
  useEffect(() => {
    if (!isRotating || visibleSkills.length <= 1) return;
    const timer = setInterval(handleNext, ROTATION_INTERVAL);
    return () => clearInterval(timer);
  }, [isRotating, visibleSkills.length, handleNext]);

  const activeSkill = visibleSkills[activeIndex] || visibleSkills[0];

  return (
    <section
      id="skills"
      className="relative py-24 overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #050505 0%, #0C0D12 50%, #141416 100%)",
      }}
    >
      {/* Top-right & center Cobalt Blue / Deep Indigo ambient aura (like reference screenshot) */}
      <div
        className="absolute -top-24 right-0 w-[520px] h-[520px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(58,84,140,0.38) 0%, rgba(27,42,89,0.2) 45%, transparent 72%)",
          filter: "blur(70px)",
        }}
      />
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[560px] h-[340px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(27,42,89,0.45) 0%, rgba(58,84,140,0.22) 50%, transparent 75%)",
          filter: "blur(80px)",
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top Copy Area matching Figma Rotating Skill Reference */}
        <div className="max-w-3xl mb-10 text-left">
          <span className="text-xs font-unbounded text-[#7E9AD6] tracking-widest uppercase block mb-3">
            // 02 · TECHNICAL STACK
          </span>

          <h2 className="font-unbounded text-4xl sm:text-5xl font-bold text-[#FFFFFF] tracking-tight mb-4">
            My <span className="text-[#EAE6DF]">Skills</span>
          </h2>

          <p className="font-montserrat text-sm sm:text-base text-[#EAE6DF]/80 leading-relaxed mb-7 max-w-2xl">
            Continuously rotating across my engineering stack — covering{" "}
            <span className="text-[#FFFFFF] font-medium">Python, Java, HTML &amp; SQL</span>, core{" "}
            <span className="text-[#FFFFFF] font-medium">AI, ML &amp; Data Analysis</span>,{" "}
            <span className="text-[#FFFFFF] font-medium">MongoDB &amp; MySQL</span>,{" "}
            <span className="text-[#FFFFFF] font-medium">React.js &amp; Node.js</span>, and modern cloud &amp; AI tools.
          </p>

          {/* CTA Pill + "-> see more" trigger exactly matching Figma reference */}
          <div className="flex flex-wrap items-center gap-6">
            <a href="#contact" className="button-panda !py-3 !px-7 !text-xs">
              <span>contact me</span>
              <i className="ri-send-plane-line" />
            </a>

            <button
              type="button"
              onClick={() => setShowAllMatrix((v) => !v)}
              className="inline-flex items-center gap-2 text-sm font-montserrat text-[#EAE6DF] hover:text-[#FFFFFF] transition-colors group cursor-pointer"
            >
              <i
                className={`ri-arrow-right-line text-lg text-[#7E9AD6] transition-transform duration-300 ${
                  showAllMatrix ? "rotate-90" : "group-hover:translate-x-1"
                }`}
              />
              <span>{showAllMatrix ? "hide full list" : "see more"}</span>
            </button>
          </div>
        </div>

        {/* Clean Category Filter Strip */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categoryMeta.map((cat) => {
            const isSelected = selectedCategory === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-montserrat transition-all ${
                  isSelected
                    ? "bg-gradient-to-r from-[#1B2A59] to-[#3A548C] text-[#FFFFFF] border border-[#EAE6DF]/40 shadow-lg shadow-[#1B2A59]/50"
                    : "glass-pill text-[#EAE6DF]/75 hover:text-[#FFFFFF] hover:border-[#3A548C]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* ═══════════════════════════════════════════════════════════
            FIGMA-STYLE ORBITAL ROTATING SKILL WHEEL
            ═══════════════════════════════════════════════════════════ */}
        <div className="relative w-full h-[380px] sm:h-[430px] overflow-hidden flex items-end justify-center select-none">
          {/* Outer Circular Orbit Track Ring rising from bottom */}
          <div
            className="relative w-[340px] h-[340px] sm:w-[560px] sm:h-[560px] translate-y-[125px] sm:translate-y-[215px] rounded-full border border-[#EAE6DF]/15 flex items-center justify-center"
            style={{
              background:
                "radial-gradient(circle at 50% 15%, rgba(58,84,140,0.16) 0%, rgba(20,20,22,0.45) 48%, rgba(5,5,5,0.85) 100%)",
              boxShadow: "0 0 60px rgba(27,42,89,0.28), inset 0 1px 1px rgba(234,230,223,0.12)",
            }}
          >
            {/* Inner Secondary Ring Accent */}
            <div className="absolute inset-8 sm:inset-14 rounded-full border border-[#3A548C]/25 pointer-events-none" />

            {/* Orbiting Skill Badges Around the Ring */}
            {visibleSkills.map((skill, idx) => {
              const total = visibleSkills.length;
              let offset = idx - activeIndex;
              if (offset > total / 2) offset -= total;
              if (offset < -total / 2) offset += total;

              const isCurrent = offset === 0;
              // Spread visible slots cleanly along a 240deg upper arc; hide far back items cleanly
              const maxSlots = Math.min(total, 9);
              const angleStep = total <= 5 ? 36 : 26;
              const angleDeg = offset * angleStep;
              const angleRad = (angleDeg * Math.PI) / 180;

              const isVisible = Math.abs(angleDeg) <= 105;
              if (!isVisible && total > maxSlots) return null;

              // Radius matches circle track edge
              const radiusDesktop = 278;
              const radiusMobile = 168;
              const xDesktop = Math.sin(angleRad) * radiusDesktop;
              const yDesktop = -Math.cos(angleRad) * radiusDesktop;
              const xMobile = Math.sin(angleRad) * radiusMobile;
              const yMobile = -Math.cos(angleRad) * radiusMobile;

              return (
                <motion.button
                  key={skill.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  animate={{
                    x: isMobile ? xMobile : xDesktop,
                    y: isMobile ? yMobile : yDesktop,
                    scale: isCurrent ? 1.32 : Math.max(0.74, 1 - Math.abs(offset) * 0.09),
                    opacity: isCurrent ? 1 : Math.max(0.28, 1 - Math.abs(offset) * 0.22),
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 220,
                    damping: 24,
                  }}
                  style={{
                    position: "absolute",
                    zIndex: isCurrent ? 30 : 20 - Math.abs(offset),
                  }}
                  title={`${skill.name} (${skill.category})`}
                  className="group cursor-pointer focus:outline-none"
                >
                  <div
                    className={`w-12 h-12 sm:w-16 sm:h-16 rounded-2xl flex flex-col items-center justify-center transition-all duration-300 ${
                      isCurrent
                        ? "bg-gradient-to-br from-[#1B2A59] via-[#3A548C] to-[#141416] border-2 border-[#EAE6DF] text-[#FFFFFF] shadow-[0_0_32px_rgba(58,84,140,0.85)]"
                        : "bg-[#141416]/95 border border-[#EAE6DF]/20 text-[#EAE6DF]/85 hover:border-[#3A548C] hover:text-[#FFFFFF] shadow-lg shadow-black/70"
                    }`}
                  >
                    <i className={`${skill.icon} text-lg sm:text-2xl`} />
                    <span className="text-[8px] sm:text-[9px] font-mono font-semibold tracking-wider mt-0.5 uppercase">
                      {skill.short}
                    </span>
                  </div>
                </motion.button>
              );
            })}

            {/* Center Stage Inside the Orbit Circle (Big Emblem + Title + Description) */}
            <div className="relative z-20 -translate-y-[58px] sm:-translate-y-[105px] px-6 max-w-[270px] sm:max-w-[380px] text-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSkill.id}
                  initial={{ opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-col items-center"
                >
                  {/* Large Center Glowing Emblem */}
                  <div className="relative mb-3">
                    <div
                      className="absolute inset-0 rounded-2xl blur-xl opacity-75"
                      style={{ background: "linear-gradient(135deg, #1B2A59, #3A548C)" }}
                    />
                    <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-[#1B2A59] to-[#3A548C] border border-[#EAE6DF]/40 flex items-center justify-center text-[#FFFFFF] shadow-2xl">
                      <i className={`${activeSkill.icon} text-3xl sm:text-4xl`} />
                    </div>
                  </div>

                  {/* Category Chip */}
                  <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-[#1B2A59]/70 border border-[#3A548C] text-[#EAE6DF] mb-1.5">
                    {activeSkill.category}
                  </span>

                  {/* Active Skill Name */}
                  <h3 className="font-unbounded text-xl sm:text-3xl font-bold text-[#FFFFFF] tracking-tight mb-1.5">
                    {activeSkill.name}
                  </h3>

                  {/* Concise Description */}
                  <p className="font-montserrat text-[11px] sm:text-xs text-[#EAE6DF]/80 leading-relaxed line-clamp-2">
                    {activeSkill.desc}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Left / Right Subtle Rotation Controls on bottom edges */}
          <div className="absolute bottom-3 inset-x-0 flex items-center justify-center gap-3 z-30">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Rotate skills left"
              className="w-8 h-8 rounded-full glass-pill text-[#EAE6DF] hover:text-[#FFFFFF] hover:border-[#3A548C] flex items-center justify-center transition-all"
            >
              <i className="ri-arrow-left-s-line text-lg" />
            </button>

            <button
              type="button"
              onClick={() => setIsRotating((r) => !r)}
              className="px-3 py-1 rounded-full glass-pill text-[10px] font-mono text-[#EAE6DF] hover:border-[#3A548C] flex items-center gap-1.5"
            >
              <i className={isRotating ? "ri-pause-fill text-[#7E9AD6]" : "ri-play-fill text-[#7E9AD6]"} />
              <span>{isRotating ? "Auto-rotating" : "Paused"}</span>
              <span className="text-[#EAE6DF]/50">
                ({activeIndex + 1}/{visibleSkills.length})
              </span>
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Rotate skills right"
              className="w-8 h-8 rounded-full glass-pill text-[#EAE6DF] hover:text-[#FFFFFF] hover:border-[#3A548C] flex items-center justify-center transition-all"
            >
              <i className="ri-arrow-right-s-line text-lg" />
            </button>
          </div>
        </div>

        {/* Expandable Minimalist 6-Category Skill Overview (Triggered by "-> see more") */}
        <AnimatePresence>
          {showAllMatrix && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden mt-8"
            >
              <div className="glass-panel rounded-[2rem] p-6 sm:p-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { title: "Programming Languages", items: ["Python", "Java", "HTML", "SQL"] },
                  { title: "Domains", items: ["Artificial Intelligence", "Data Science", "Full-Stack Web Development"] },
                  { title: "Core Areas", items: ["AI", "ML", "Data Analysis"] },
                  { title: "Database", items: ["MongoDB", "MySQL"] },
                  { title: "Frameworks", items: ["Node.js", "React.js"] },
                  { title: "Tools", items: ["VS Code", "Colab", "GitHub", "AWS", "Claude"] },
                ].map((group) => (
                  <div key={group.title} className="space-y-2.5">
                    <h4 className="font-unbounded text-xs uppercase tracking-wider text-[#7E9AD6]">
                      {group.title}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="font-montserrat text-xs px-3 py-1.5 rounded-full bg-[#050505]/80 border border-[#EAE6DF]/15 text-[#EAE6DF]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
