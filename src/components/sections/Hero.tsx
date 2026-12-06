import { motion } from "framer-motion";
import { ArrowUpRight, Mail, Phone, MapPin, ChevronDown } from "lucide-react";
import { personal } from "../../data/portfolio";
import praveenTransparent from "../../assets/praveen_transparent.png";
import praveenPortrait from "../../assets/praveen_portrait.jpg";

function GithubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const FLOATING_SHARDS = [
  { top: "16%", left: "7%", w: "86px", h: "22px", rot: -18, blur: "blur-[1px]", dy: -12, dur: 6.5 },
  { top: "24%", right: "8%", w: "105px", h: "28px", rot: 22, blur: "blur-[0.5px]", dy: 14, dur: 7.5 },
  { top: "56%", left: "13%", w: "62px", h: "16px", rot: 14, blur: "blur-[2px]", dy: 10, dur: 5.8 },
  { top: "52%", right: "14%", w: "74px", h: "18px", rot: -26, blur: "blur-[2px]", dy: -14, dur: 6.8 },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-24 pb-14 md:pt-28 md:pb-16 overflow-hidden flex flex-col justify-between bg-transparent"
    >
      {/* Editorial Split-Contrast Backdrop (pin.it/1tRzIPUmZ inspired) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 46% 52% at 62% 40%, rgba(226, 232, 240, 0.16) 0%, rgba(56, 189, 248, 0.11) 38%, rgba(6, 7, 11, 0.35) 75%)",
        }}
      />

      {/* Thin Architectural Center Framing Axis */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[1px] bg-gradient-to-b from-transparent via-white/10 to-transparent pointer-events-none"
      />

      {/* Drifting Depth-of-Field Monolith Shards */}
      {FLOATING_SHARDS.map((shard, i) => (
        <motion.div
          key={i}
          aria-hidden="true"
          animate={{ y: [0, shard.dy, 0], rotate: [shard.rot, shard.rot + 4, shard.rot] }}
          transition={{ duration: shard.dur, repeat: Infinity, ease: "easeInOut" }}
          className={`hidden md:block absolute pointer-events-none rounded-sm bg-gradient-to-br from-slate-200/25 via-slate-500/20 to-black/80 border border-white/15 shadow-2xl ${shard.blur}`}
          style={{
            top: shard.top,
            left: shard.left,
            right: shard.right,
            width: shard.w,
            height: shard.h,
          }}
        />
      ))}

      {/* Main Centerpiece: Giant "PORTFOLIO" Wordmark + Layered Cutout Portrait */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 w-full flex-1 flex flex-col justify-center relative z-10">
        {/* Micro Editorial Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-2 sm:mb-4 relative z-30"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full glass-pill border-[#0891B2]/50 bg-[#0891B2]/15">
            <span className="w-2 h-2 rounded-full bg-[#38BDF8] animate-ping" />
            <span className="text-[11px] font-mono text-[#38BDF8] font-medium uppercase tracking-wider">
              EP · Available for Roles
            </span>
          </span>
          <span className="hidden sm:inline text-xs font-mono text-slate-400 tracking-[0.2em] uppercase">
            Praveen Kumar E · AI &amp; Data Science
          </span>
        </motion.div>

        {/* Composite Visual Stage: Giant Background "PORTFOLIO" + Foreground Cutout Photo */}
        <div className="relative w-full min-h-[370px] sm:min-h-[460px] lg:min-h-[520px] flex items-end justify-center overflow-visible">
          {/* Layer 1 (Back): Massive Full-Width Display Wordmark */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-0 top-1/2 -translate-y-[58%] flex flex-col items-center justify-center pointer-events-none select-none z-10"
          >
            <h1 className="font-unbounded font-black uppercase text-[clamp(3.15rem,13.5vw,11.75rem)] tracking-[-0.045em] leading-[0.88] text-center whitespace-nowrap text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-100 to-[#38BDF8]/75 drop-shadow-[0_12px_45px_rgba(0,0,0,0.85)]">
              PORTFOLIO
            </h1>
            <span className="mt-2 font-mono text-[10px] sm:text-xs tracking-[0.42em] uppercase text-slate-300/75">
              CREATIVE AI · DATA SCIENCE · ENGINEERING
            </span>
          </motion.div>

          {/* Subtle Atmospheric Glow Halo Behind Cutout Silhouette */}
          <div
            aria-hidden="true"
            className="absolute bottom-8 left-1/2 -translate-x-1/2 w-[300px] sm:w-[400px] h-[300px] sm:h-[400px] rounded-full blur-[95px] opacity-65 pointer-events-none z-10"
            style={{
              background:
                "radial-gradient(circle, rgba(255,255,255,0.22) 0%, rgba(56,189,248,0.25) 42%, rgba(124,58,237,0.18) 70%, transparent 100%)",
            }}
          />

          {/* Layer 2 (Front): Clean Cutout Portrait Interlocking Over "PORTFOLIO" */}
          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-20 flex flex-col items-center justify-end"
          >
            <div className="relative w-[270px] sm:w-[340px] md:w-[390px] lg:w-[430px] h-[340px] sm:h-[420px] md:h-[470px] flex items-end justify-center">
              <img
                src={praveenTransparent}
                alt="Praveen Kumar E"
                className="w-full h-full object-contain object-bottom drop-shadow-[0_24px_45px_rgba(0,0,0,0.95)] contrast-[1.06] brightness-[1.02]"
                style={{
                  maskImage:
                    "linear-gradient(180deg, #000 0%, #000 82%, transparent 100%)",
                  WebkitMaskImage:
                    "linear-gradient(180deg, #000 0%, #000 82%, transparent 100%)",
                }}
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = praveenPortrait;
                }}
              />
            </div>
          </motion.div>

          {/* Layer 3 (Foreground Outlined Echo Text Over Torso for Editorial Depth) */}
          <div
            aria-hidden="true"
            className="hidden sm:flex absolute inset-x-0 top-1/2 -translate-y-[58%] items-center justify-center pointer-events-none select-none z-30 opacity-25"
          >
            <span
              className="font-unbounded font-black uppercase text-[clamp(3.15rem,13.5vw,11.75rem)] tracking-[-0.045em] leading-[0.88] text-transparent whitespace-nowrap"
              style={{
                WebkitTextStroke: "1px rgba(255, 255, 255, 0.65)",
              }}
            >
              PORTFOLIO
            </span>
          </div>

          {/* Grounded Center Pill Button Matching pin.it/1tRzIPUmZ ("READ MORE") */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30"
          >
            <a
              href="#about"
              className="inline-flex items-center gap-2.5 px-7 py-2.5 rounded-full bg-[#0A0C12]/90 backdrop-blur-xl border border-white/25 text-white text-xs font-mono uppercase tracking-[0.22em] shadow-[0_12px_35px_rgba(0,0,0,0.9)] hover:border-[#38BDF8] hover:bg-[#0891B2]/30 hover:shadow-[0_0_28px_rgba(56,189,248,0.45)] transition-all"
            >
              <span>Read More</span>
              <ChevronDown size={14} className="text-[#38BDF8]" />
            </a>
          </motion.div>
        </div>

        {/* Lower Asymmetric Editorial Bar: Left Bio & Links | Right Discipline & Metrics */}
        <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-30">
          {/* Left Side: Greeting, Role Summary & CTAs */}
          <div className="lg:col-span-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5 text-left">
            <div>
              <h2 className="font-unbounded text-xl sm:text-2xl font-bold text-white tracking-tight">
                Praveen <span className="text-[#38BDF8]">Kumar E</span>
              </h2>
              <p className="text-xs sm:text-sm font-montserrat text-slate-400 max-w-md mt-1 leading-relaxed">
                3rd-year B.Tech in AI &amp; Data Science — building neural vision models, autonomous agents, and production web systems.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a href="#projects" className="button-panda !py-2.5 !px-5 !text-xs">
                <span>View Projects</span>
                <ArrowUpRight size={14} />
              </a>
              <a href="#contact" className="button-secondary-panda !py-2.5 !px-5 !text-xs">
                <span>Contact</span>
              </a>
            </div>
          </div>

          {/* Right Side: Location, Counts & Social Row */}
          <div className="lg:col-span-5 flex flex-wrap items-center lg:justify-end gap-4 text-xs font-mono text-slate-300">
            <span className="inline-flex items-center gap-1.5 text-slate-400">
              <MapPin size={13} className="text-[#38BDF8]" />
              {personal.location}
            </span>

            <span className="text-slate-700">|</span>

            <div className="flex items-center gap-2.5">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full glass-pill flex items-center justify-center text-slate-300 hover:text-white hover:border-[#0891B2] hover:bg-[#0891B2]/30 transition-all"
                aria-label="GitHub"
              >
                <GithubIcon size={16} />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full glass-pill flex items-center justify-center text-slate-300 hover:text-white hover:border-[#0891B2] hover:bg-[#0891B2]/30 transition-all"
                aria-label="LinkedIn"
              >
                <LinkedinIcon size={16} />
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="w-9 h-9 rounded-full glass-pill flex items-center justify-center text-slate-300 hover:text-white hover:border-[#0891B2] hover:bg-[#0891B2]/30 transition-all"
                aria-label="Email"
              >
                <Mail size={16} />
              </a>
              <a
                href={`tel:${personal.phone}`}
                className="w-9 h-9 rounded-full glass-pill flex items-center justify-center text-slate-300 hover:text-white hover:border-[#0891B2] hover:bg-[#0891B2]/30 transition-all"
                aria-label="Phone"
              >
                <Phone size={15} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
