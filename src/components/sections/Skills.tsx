import { motion } from "framer-motion";

const skillGroups = [
  {
    id: "domains",
    label: "Domains",
    icon: "ri-compass-3-line",
    items: ["Artificial Intelligence", "Data Science", "Full-Stack Web Development"],
  },
  {
    id: "core-areas",
    label: "Core Areas",
    icon: "ri-brain-line",
    items: ["Data Analysis", "AI", "ML"],
  },
  {
    id: "languages",
    label: "Languages",
    icon: "ri-code-s-slash-line",
    items: ["Python", "SQL", "JavaScript", "HTML", "CSS"],
  },
  {
    id: "database-framework",
    label: "Database & Framework",
    icon: "ri-database-2-line",
    items: ["MongoDB", "React.js", "Node.js", "Express.js"],
  },
  {
    id: "tools",
    label: "Tools",
    icon: "ri-tools-line",
    items: ["Claude", "ChatGPT", "GitHub", "Jupyter Notebook", "VS Code", "AWS"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 bg-void overflow-hidden">
      {/* Subtle Electric Cobalt glow for glassmorphism */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-[#173FAD]/20 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-[#2454E0]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean Section Header */}
        <div className="mb-12 text-left">
          <span className="text-xs font-unbounded text-first-light tracking-widest uppercase block mb-3">
            // 02 · SKILLS
          </span>
          <h2 className="font-unbounded text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight">
            Skills &amp; <span className="text-first-light">Specializations</span>
          </h2>
          <p className="font-montserrat text-slate-400 text-sm mt-3 max-w-xl">
            Core domains, programming languages, frameworks, and tools I build with.
          </p>
        </div>

        {/* Minimalist Unified Glassmorphic Spec Sheet */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-panel rounded-[2rem] divide-y divide-white/[0.07]"
        >
          {skillGroups.map((group) => (
            <div
              key={group.id}
              className="p-6 sm:px-8 sm:py-6 flex flex-col md:flex-row md:items-center gap-4 md:gap-8 hover:bg-[#173FAD]/[0.06] transition-colors"
            >
              {/* Left: Clean Category Label */}
              <div className="flex items-center gap-3 md:w-60 shrink-0">
                <span className="w-9 h-9 rounded-xl bg-[#050505]/70 border border-[#173FAD]/50 flex items-center justify-center text-first-light text-lg shrink-0">
                  <i className={group.icon} />
                </span>
                <h3 className="font-unbounded text-sm sm:text-base font-semibold text-white">
                  {group.label}
                </h3>
              </div>

              {/* Right: Easy-to-scan Skill Pills */}
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="font-montserrat text-xs sm:text-sm px-3.5 py-1.5 rounded-full glass-pill text-slate-200 hover:border-[#173FAD] hover:bg-[#173FAD]/25 hover:text-white transition-all"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
