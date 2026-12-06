import { motion } from "framer-motion";

/**
 * Cohesive ambient AI / Data-Science & Editorial architectural background
 * rendered fixed behind all portfolio sections so pages share a connected visual canvas.
 */
export default function PortfolioBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#06070B]"
    >
      {/* Subtle Architectural Coordinate Grid */}
      <div
        className="absolute inset-0 opacity-[0.22]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(148, 163, 184, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.08) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse 85% 75% at 50% 45%, #000 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 75% at 50% 45%, #000 35%, transparent 100%)",
        }}
      />

      {/* Micro Data-Node Matrix */}
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(56, 189, 248, 0.45) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
          maskImage:
            "radial-gradient(ellipse 75% 70% at 50% 50%, #000 20%, transparent 95%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 70% at 50% 50%, #000 20%, transparent 95%)",
        }}
      />

      {/* Topographic & Neural Data Contour Vectors */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full opacity-[0.22]"
      >
        <defs>
          <linearGradient id="bg-trace-cyan" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(56,189,248,0)" />
            <stop offset="50%" stopColor="rgba(56,189,248,0.45)" />
            <stop offset="100%" stopColor="rgba(124,58,237,0)" />
          </linearGradient>
          <linearGradient id="bg-trace-violet" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(124,58,237,0)" />
            <stop offset="50%" stopColor="rgba(124,58,237,0.35)" />
            <stop offset="100%" stopColor="rgba(56,189,248,0)" />
          </linearGradient>
        </defs>

        <path
          d="M-80,180 C240,80 520,260 820,150 C1100,45 1280,190 1520,120"
          fill="none"
          stroke="url(#bg-trace-cyan)"
          strokeWidth="1"
        />
        <path
          d="M-60,460 C260,360 560,540 890,420 C1150,320 1320,480 1520,400"
          fill="none"
          stroke="url(#bg-trace-violet)"
          strokeWidth="1"
        />
        <path
          d="M-80,740 C280,650 580,810 920,690 C1180,595 1350,730 1520,680"
          fill="none"
          stroke="url(#bg-trace-cyan)"
          strokeWidth="0.9"
        />

        {/* Subtle geometric telemetry crosshairs */}
        <circle cx="240" cy="180" r="2.5" fill="#38BDF8" opacity="0.55" />
        <circle cx="890" cy="420" r="2.5" fill="#A78BFA" opacity="0.55" />
        <circle cx="1180" cy="650" r="2.5" fill="#38BDF8" opacity="0.45" />
      </svg>

      {/* Atmospheric Multi-Zone Radial Washes */}
      <motion.div
        animate={{ opacity: [0.22, 0.34, 0.22], scale: [1, 1.06, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-40 left-[12%] w-[560px] h-[560px] rounded-full blur-[150px]"
        style={{
          background:
            "radial-gradient(circle, rgba(56,189,248,0.22) 0%, rgba(8,145,178,0.08) 55%, transparent 75%)",
        }}
      />
      <motion.div
        animate={{ opacity: [0.18, 0.28, 0.18], scale: [1.04, 0.98, 1.04] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[38%] -right-40 w-[620px] h-[620px] rounded-full blur-[160px]"
        style={{
          background:
            "radial-gradient(circle, rgba(124,58,237,0.22) 0%, rgba(56,189,248,0.08) 55%, transparent 75%)",
        }}
      />
      <div
        className="absolute -bottom-48 left-1/3 w-[540px] h-[540px] rounded-full blur-[150px] opacity-25"
        style={{
          background:
            "radial-gradient(circle, rgba(8,145,178,0.24) 0%, rgba(124,58,237,0.12) 55%, transparent 75%)",
        }}
      />
    </div>
  );
}
