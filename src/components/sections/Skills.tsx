import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface SkillItem {
  id: string;
  name: string;
  short: string;
  icon: string;
}

interface SkillCategoryGroup {
  id: string;
  title: string;
  accent: string;
  glowRgba: string;
  badgeBg: string;
  items: SkillItem[];
}

const skillGroups: SkillCategoryGroup[] = [
  {
    id: "programming-languages",
    title: "Programming Languages",
    accent: "#FACC15",
    glowRgba: "rgba(250, 204, 21, 0.28)",
    badgeBg: "rgba(250, 204, 21, 0.14)",
    items: [
      { id: "python", name: "Python", short: "PY", icon: "ri-terminal-box-line" },
      { id: "java", name: "Java", short: "JAVA", icon: "ri-cup-line" },
      { id: "html", name: "HTML", short: "HTML", icon: "ri-html5-line" },
      { id: "sql", name: "SQL", short: "SQL", icon: "ri-table-line" },
    ],
  },
  {
    id: "domains",
    title: "Domains",
    accent: "#38BDF8",
    glowRgba: "rgba(56, 189, 248, 0.3)",
    badgeBg: "rgba(56, 189, 248, 0.14)",
    items: [
      { id: "ai-domain", name: "Artificial Intelligence", short: "AI", icon: "ri-sparkling-2-line" },
      { id: "ds-domain", name: "Data Science", short: "DS", icon: "ri-bar-chart-grouped-line" },
      { id: "fullstack-domain", name: "Full-Stack Web Development", short: "WEB", icon: "ri-global-line" },
    ],
  },
  {
    id: "core-areas",
    title: "Core Areas",
    accent: "#8B5CF6",
    glowRgba: "rgba(139, 92, 246, 0.3)",
    badgeBg: "rgba(139, 92, 246, 0.14)",
    items: [
      { id: "core-ai", name: "AI", short: "AI", icon: "ri-robot-2-line" },
      { id: "core-ml", name: "ML", short: "ML", icon: "ri-brain-line" },
      { id: "core-da", name: "Data Analysis", short: "DA", icon: "ri-pie-chart-2-line" },
    ],
  },
  {
    id: "database",
    title: "Database",
    accent: "#22C55E",
    glowRgba: "rgba(34, 197, 94, 0.28)",
    badgeBg: "rgba(34, 197, 94, 0.14)",
    items: [
      { id: "mongodb", name: "MongoDB", short: "MDB", icon: "ri-leaf-line" },
      { id: "mysql", name: "MySQL", short: "SQL", icon: "ri-database-2-line" },
    ],
  },
  {
    id: "frameworks",
    title: "Frameworks",
    accent: "#22D3EE",
    glowRgba: "rgba(34, 211, 238, 0.28)",
    badgeBg: "rgba(34, 211, 238, 0.14)",
    items: [
      { id: "nodejs", name: "Node.js", short: "NODE", icon: "ri-nodejs-line" },
      { id: "reactjs", name: "React.js", short: "REACT", icon: "ri-reactjs-line" },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    accent: "#A855F7",
    glowRgba: "rgba(168, 85, 247, 0.28)",
    badgeBg: "rgba(168, 85, 247, 0.14)",
    items: [
      { id: "vscode", name: "VS Code", short: "VSC", icon: "ri-code-box-line" },
      { id: "colab", name: "Colab", short: "COLAB", icon: "ri-play-circle-line" },
      { id: "github", name: "GitHub", short: "GIT", icon: "ri-github-fill" },
      { id: "aws", name: "AWS", short: "AWS", icon: "ri-cloud-line" },
      { id: "claude", name: "Claude", short: "CLD", icon: "ri-shining-2-line" },
    ],
  },
];

function SeparateSkillWheel({ group, delayOffset }: { group: SkillCategoryGroup; delayOffset: number }) {
  const [activeIndex, setActiveIndex] = useState(0);

  // Separate automatic rotation timer per category
  useEffect(() => {
    if (group.items.length <= 1) return;
    let interval: ReturnType<typeof setInterval>;
    const startDelay = setTimeout(() => {
      interval = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % group.items.length);
      }, 2400);
    }, delayOffset);

    return () => {
      clearTimeout(startDelay);
      if (interval) clearInterval(interval);
    };
  }, [group.items.length, delayOffset]);

  const activeItem = group.items[activeIndex] || group.items[0];
  const radius = 104;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45 }}
      className="relative rounded-[1.75rem] border border-white/10 bg-[#0B0D14]/90 backdrop-blur-xl overflow-hidden flex flex-col justify-between shadow-2xl"
    >
      {/* Top-right radial ambient glow matching Figma pic */}
      <div
        className="absolute -top-12 -right-12 w-48 h-48 rounded-full pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${group.glowRgba} 0%, transparent 72%)`,
          filter: "blur(32px)",
        }}
      />

      {/* Top: Category Title + ALL Skills Shown Normally */}
      <div className="p-5 pb-3 relative z-10">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-unbounded text-base font-bold text-white tracking-tight">
            {group.title}
          </h3>
          <span
            className="text-[10px] font-mono px-2.5 py-0.5 rounded-full font-semibold"
            style={{
              backgroundColor: group.badgeBg,
              color: group.accent,
              border: `1px solid ${group.accent}45`,
            }}
          >
            {group.items.length}
          </span>
        </div>

        {/* Full Visible List (never hidden) */}
        <div className="flex flex-wrap gap-1.5">
          {group.items.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="font-montserrat text-[11px] px-2.5 py-1 rounded-full transition-all cursor-pointer"
                style={
                  isActive
                    ? {
                        backgroundColor: group.accent,
                        color: "#06070B",
                        fontWeight: 700,
                        boxShadow: `0 0 14px ${group.glowRgba}`,
                      }
                    : {
                        backgroundColor: "rgba(255,255,255,0.05)",
                        color: "#CBD5E1",
                        border: "1px solid rgba(255,255,255,0.1)",
                      }
                }
              >
                {item.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom: Individual Orbital Rotating Ring for This Category */}
      <div className="relative h-[175px] w-full overflow-hidden flex items-end justify-center select-none mt-1">
        {/* Bottom glow aura */}
        <div
          className="absolute -bottom-8 w-52 h-32 rounded-full pointer-events-none"
          style={{
            background: `radial-gradient(circle, ${group.glowRgba} 0%, transparent 72%)`,
            filter: "blur(26px)",
          }}
        />

        {/* Circular Arc Track */}
        <div
          className="relative w-[220px] h-[220px] translate-y-[74px] rounded-full border border-white/15 flex items-center justify-center"
          style={{
            background: `radial-gradient(circle at 50% 20%, ${group.badgeBg} 0%, rgba(6,7,11,0.85) 70%)`,
          }}
        >
          {/* Orbiting Badges */}
          {group.items.map((item, idx) => {
            const total = group.items.length;
            let offset = idx - activeIndex;
            if (offset > total / 2) offset -= total;
            if (offset < -total / 2) offset += total;

            const isCurrent = offset === 0;
            const angleStep = total === 2 ? 52 : total === 3 ? 44 : 38;
            const angleRad = ((offset * angleStep) * Math.PI) / 180;
            const x = Math.sin(angleRad) * radius;
            const y = -Math.cos(angleRad) * radius;

            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                animate={{
                  x,
                  y,
                  scale: isCurrent ? 1.24 : 0.82,
                  opacity: isCurrent ? 1 : 0.45,
                }}
                transition={{
                  type: "spring",
                  stiffness: 240,
                  damping: 22,
                }}
                style={{
                  position: "absolute",
                  zIndex: isCurrent ? 25 : 15,
                  borderColor: isCurrent ? group.accent : "rgba(255,255,255,0.16)",
                  boxShadow: isCurrent ? `0 0 22px ${group.glowRgba}` : "none",
                }}
                className="w-10 h-10 rounded-xl bg-[#0F121B] border flex flex-col items-center justify-center text-white cursor-pointer"
                title={item.name}
              >
                <i className={`${item.icon} text-sm`} style={{ color: isCurrent ? group.accent : "#CBD5E1" }} />
                <span className="text-[7px] font-mono font-bold tracking-wider uppercase text-slate-300">
                  {item.short}
                </span>
              </motion.button>
            );
          })}

          {/* Center Stage Active Skill Emblem + Name */}
          <div className="relative z-20 -translate-y-[42px] px-4 text-center max-w-[170px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col items-center"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-1.5 border"
                  style={{
                    backgroundColor: group.badgeBg,
                    borderColor: `${group.accent}80`,
                    boxShadow: `0 0 20px ${group.glowRgba}`,
                  }}
                >
                  <i className={`${activeItem.icon} text-xl`} style={{ color: group.accent }} />
                </div>
                <span className="font-unbounded text-xs font-bold text-white leading-tight line-clamp-1">
                  {activeItem.name}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-20 bg-[#06070B] overflow-hidden">
      {/* Ambient Obsidian + Cyan + Violet glow matching Figma pic */}
      <div
        className="absolute top-12 right-0 w-[480px] h-[480px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(56,189,248,0.18) 0%, rgba(124,58,237,0.12) 50%, transparent 75%)",
          filter: "blur(80px)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Clean Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 text-left">
          <div>
            <span className="text-xs font-unbounded text-[#38BDF8] tracking-widest uppercase block mb-2">
              // 02 · SKILLS
            </span>
            <h2 className="font-unbounded text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
              My <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] to-[#A78BFA]">Skills</span>
            </h2>
          </div>

          <a href="#contact" className="button-panda !py-2.5 !px-6 !text-xs self-start md:self-auto">
            <span>contact me</span>
            <i className="ri-send-plane-line" />
          </a>
        </div>

        {/* 6 Separate Rotating Category Wheels (All Skills Visible Normally) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, idx) => (
            <SeparateSkillWheel key={group.id} group={group} delayOffset={idx * 350} />
          ))}
        </div>
      </div>
    </section>
  );
}
