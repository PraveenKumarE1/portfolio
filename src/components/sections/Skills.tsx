import { motion } from "framer-motion";

const skillRows = [
  {
    label: "Domains",
    items: ["Artificial Intelligence", "Data Science", "Full-Stack Web Development"],
  },
  {
    label: "Core Areas",
    items: ["Data Analysis", "AI", "ML"],
  },
  {
    label: "Languages",
    items: ["Python", "SQL", "JavaScript", "HTML", "CSS"],
  },
  {
    label: "Database & Framework",
    items: ["MongoDB", "React.js", "Node.js", "Express.js"],
  },
  {
    label: "Tools",
    items: ["Claude", "ChatGPT", "GitHub", "Jupyter Notebook", "VS Code", "AWS"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 bg-void overflow-hidden">
      {/* Subtle Midnight + Electric Cobalt Ambient Glow */}
      <div className="absolute top-1/3 -right-40 w-96 h-96 bg-[#173FAD]/20 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 -left-40 w-80 h-80 bg-[#2454E0]/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Minimalist Header */}
        <div className="mb-10 text-left">
          <span className="text-xs font-unbounded text-first-light tracking-widest uppercase block mb-2">
            // 02 · SKILLS
          </span>
          <h2 className="font-unbounded text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Skills &amp; <span className="text-first-light">Stack</span>
          </h2>
        </div>

        {/* Clean Minimalist Glassmorphic Matrix */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-panel divide-y divide-white/[0.08] p-2 sm:p-4"
        >
          {skillRows.map((row, idx) => (
            <motion.div
              key={row.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06, duration: 0.4 }}
              className="flex flex-col md:flex-row md:items-center gap-3 md:gap-8 p-4 sm:p-5 group"
            >
              {/* Category Label */}
              <div className="md:w-52 shrink-0 flex items-center gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#173FAD] shadow-[0_0_8px_#5A84FF] shrink-0" />
                <h3 className="font-unbounded text-xs sm:text-sm font-semibold text-slate-200 group-hover:text-first-light transition-colors tracking-wide">
                  {row.label}
                </h3>
              </div>

              {/* Minimal Skill Chips */}
              <div className="flex flex-wrap gap-2">
                {row.items.map((skill) => (
                  <span
                    key={skill}
                    className="font-montserrat text-xs sm:text-sm px-3.5 py-1.5 rounded-full glass-pill text-slate-200 hover:border-[#173FAD] hover:bg-[#173FAD]/25 hover:text-white transition-all font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
