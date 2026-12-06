import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { experience, personal } from "../../data/portfolio";

export default function Experience() {
  const [activeTab, setActiveTab] = useState<"experience" | "education">("experience");

  const workExperience = experience.filter(
    (e) => e.type === "Internship" || e.type === "Industrial Training" || e.type === "Hackathon"
  );

  const educationMilestones = [
    {
      id: "edu-1",
      role: personal.degree,
      org: `${personal.college} · Autonomous`,
      year: "2024 – 2028",
      desc: "Coursework in AI, Deep Learning, Machine Learning, Computer Vision & Databases (CGPA: 7.42 / 10.0).",
      type: "Degree",
    },
    {
      id: "edu-claude",
      role: "Claude 101 Certification",
      org: "Anthropic",
      year: "2026",
      desc: "Official Anthropic Claude 101 certification in prompting, AI workflows & LLM foundations.",
      type: "Certification",
    },
    ...experience.filter((e) => e.type === "Achievement"),
    {
      id: "edu-python",
      role: "Python Programming Certification",
      org: "GUVI | HCL · Google for Education Partner",
      year: "Sept 10, 2025",
      desc: "Certificate of Completion for Python Programming (ID: c27f17408e13c88575).",
      type: "Certification",
    },
    {
      id: "edu-nptel",
      role: "Enhancing Soft Skills & Personality (Elite 62%)",
      org: "IIT Kanpur via SWAYAM / NPTEL",
      year: "Feb – Apr 2025",
      desc: "8-week NPTEL Elite certification course (Roll No: NPTEL25HS87S1045100627).",
      type: "NPTEL Elite",
    },
  ];

  const itemsToRender = activeTab === "experience" ? workExperience : educationMilestones;

  return (
    <section id="experience" className="relative py-20 bg-transparent overflow-hidden">
      {/* Figma Pic Cyan + Violet ambient glow */}
      <div className="absolute top-1/3 -left-32 w-80 h-80 bg-[#38BDF8]/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 -right-32 w-80 h-80 bg-[#7C3AED]/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Title */}
        <div className="text-center mb-8">
          <span className="text-xs font-unbounded text-[#38BDF8] tracking-widest uppercase block mb-2">
            // 04 · TRAJECTORY
          </span>
          <h2 className="font-unbounded text-3xl sm:text-4xl font-bold text-white tracking-tight">
            <span className="text-[#38BDF8]">Work</span> &amp; Education
          </h2>
        </div>

        {/* Work / Education Dual Tabs */}
        <div className="flex justify-center mb-12">
          <div className="glass-pill p-1.5 rounded-full flex items-center gap-1.5 shadow-lg shadow-black/50">
            <button
              onClick={() => setActiveTab("experience")}
              className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs font-montserrat font-medium transition-all duration-300 ${
                activeTab === "experience"
                  ? "bg-gradient-to-r from-[#38BDF8] to-[#7C3AED] text-white shadow-md shadow-[#38BDF8]/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <span>Experience</span>
              <i className="ri-briefcase-3-line text-sm" />
            </button>

            <button
              onClick={() => setActiveTab("education")}
              className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs font-montserrat font-medium transition-all duration-300 ${
                activeTab === "education"
                  ? "bg-gradient-to-r from-[#38BDF8] to-[#7C3AED] text-white shadow-md shadow-[#38BDF8]/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <span>Education</span>
              <i className="ri-graduation-cap-line text-sm" />
            </button>
          </div>
        </div>

        {/* Straight Vertical Center Line + Compact Zigzag Boxes */}
        <div className="relative">
          {/* Straight Glowing Vertical Line (Left on mobile, Dead-Center on desktop) */}
          <div
            className="absolute left-3 md:left-1/2 md:-translate-x-1/2 top-2 bottom-2 w-[2px]"
            style={{
              background: "linear-gradient(180deg, #38BDF8 0%, #7C3AED 75%, transparent 100%)",
              boxShadow: "0 0 12px rgba(56, 189, 248, 0.65)",
            }}
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="space-y-4 sm:space-y-5"
            >
              {itemsToRender.map((item, idx) => {
                const isLeft = idx % 2 === 0;
                return (
                  <div
                    key={item.id || idx}
                    className="relative pl-9 md:pl-0 md:grid md:grid-cols-2 md:items-center group"
                  >
                    {/* Center Node Dot Anchored on Straight Vertical Line */}
                    <div className="absolute left-[5px] md:left-1/2 md:-translate-x-1/2 top-5 md:top-1/2 md:-translate-y-1/2 w-3.5 h-3.5 rounded-full bg-[#06070B] border-2 border-[#38BDF8] group-hover:scale-125 group-hover:bg-[#38BDF8] transition-all shadow-[0_0_10px_#38BDF8] z-10" />

                    {/* Zigzag Card Box (Compact Size) */}
                    <div
                      className={
                        isLeft
                          ? "md:col-start-1 md:pr-8"
                          : "md:col-start-2 md:pl-8"
                      }
                    >
                      <div className="glass-panel !rounded-2xl p-4 sm:p-5 group-hover:border-[#38BDF8]/60 transition-all duration-300">
                        <div className="flex items-start justify-between gap-2 mb-1.5">
                          <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#38BDF8]/12 border border-[#38BDF8]/30 text-[#38BDF8]">
                            {item.type || "Academic"}
                          </span>
                          <span className="font-mono text-[11px] font-semibold text-[#A78BFA] shrink-0">
                            {item.year}
                          </span>
                        </div>

                        <h3 className="font-unbounded text-sm sm:text-base font-bold text-white mb-0.5 group-hover:text-[#38BDF8] transition-colors">
                          {item.role}
                        </h3>

                        <p className="font-montserrat text-[11px] text-[#38BDF8]/90 font-medium mb-1.5">
                          {item.org}
                        </p>

                        <p className="font-montserrat text-xs text-slate-300 leading-relaxed line-clamp-2">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
