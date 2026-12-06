import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { certifications } from "../../data/portfolio";

const AUTOPLAY_INTERVAL = 3200;

export default function Certifications() {
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [activeCert, setActiveCert] = useState<(typeof certifications)[0] | null>(null);
  const [activeFilter, setActiveFilter] = useState<"all" | "hackathon" | "technical">("all");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewMode, setViewMode] = useState<"3d" | "grid">("3d");
  const [isPaused, setIsPaused] = useState(false);

  const handleCopy = (id: number, text: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredCerts = certifications.filter((cert) => {
    if (activeFilter === "hackathon") {
      return (
        cert.title.toLowerCase().includes("hackathon") ||
        cert.badge.toLowerCase().includes("hack") ||
        cert.badge.toLowerCase().includes("participation")
      );
    }
    if (activeFilter === "technical") {
      return !cert.title.toLowerCase().includes("hackathon") && !cert.badge.toLowerCase().includes("participation");
    }
    return true;
  });

  useEffect(() => {
    setCurrentIndex(0);
  }, [activeFilter]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : filteredCerts.length - 1));
  }, [filteredCerts.length]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev < filteredCerts.length - 1 ? prev + 1 : 0));
  }, [filteredCerts.length]);

  // Automatic transition across certificates
  useEffect(() => {
    if (viewMode !== "3d" || isPaused || filteredCerts.length <= 1) return;
    const timer = setInterval(handleNext, AUTOPLAY_INTERVAL);
    return () => clearInterval(timer);
  }, [viewMode, isPaused, filteredCerts.length, handleNext]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeCert) return;
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handlePrev, handleNext, activeCert]);

  const activeItem = filteredCerts[currentIndex] || filteredCerts[0];
  const isImageLeft = currentIndex % 2 === 0;

  // Build SVG zigzag coordinates matching the Mountains reference (pin.it/10sxhFgHK)
  const vertexCount = Math.max(filteredCerts.length, 2);
  const peakHeights = [52, 24, 42, 18, 46, 22, 38];
  const points = filteredCerts.map((_, i) => {
    const x = vertexCount === 1 ? 500 : 70 + (i / (vertexCount - 1)) * 860;
    const y = peakHeights[i % peakHeights.length];
    return { x, y };
  });
  const polylinePoints = points.map((p) => `${p.x},${p.y}`).join(" ");

  return (
    <section id="certifications" className="relative py-24 bg-[#06070B] overflow-hidden">
      {/* Ambient Cyan & Violet glow */}
      <div className="absolute top-1/4 -right-32 w-96 h-96 bg-[#0891B2]/20 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 -left-32 w-96 h-96 bg-[#7C3AED]/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6 text-left">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-unbounded text-[#38BDF8] tracking-widest uppercase block">
                // 05 · ACCREDITATIONS
              </span>
              <span className="text-slate-600">|</span>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-montserrat bg-[#0891B2]/15 border border-[#0891B2]/35 text-[#38BDF8] font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>Verified Credentials</span>
              </span>
            </div>

            <h2 className="font-unbounded text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-[1.2]">
              Verified <span className="text-[#38BDF8]">Credentials</span>
              <br />
              &amp; Achievements
            </h2>
          </div>

          {/* View Mode Switcher */}
          <div className="flex items-center gap-2 glass-pill p-1 rounded-full self-start md:self-end">
            <button
              onClick={() => setViewMode("3d")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-montserrat transition-all ${
                viewMode === "3d" ? "bg-[#0891B2] text-white shadow-md shadow-[#38BDF8]/30" : "text-slate-400 hover:text-white"
              }`}
            >
              <i className="ri-compass-3-line" />
              <span>Motion View</span>
            </button>
            <button
              onClick={() => setViewMode("grid")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-montserrat transition-all ${
                viewMode === "grid" ? "bg-[#0891B2] text-white shadow-md shadow-[#38BDF8]/30" : "text-slate-400 hover:text-white"
              }`}
            >
              <i className="ri-grid-fill" />
              <span>Grid View</span>
            </button>
          </div>
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex flex-wrap gap-2.5 mb-10">
          {(
            [
              {
                key: "all" as const,
                label: "All Certificates",
                icon: null,
                count: certifications.length,
              },
              {
                key: "hackathon" as const,
                label: "Hackathons & Events",
                icon: "ri-trophy-line",
                count: certifications.filter(
                  (c) =>
                    c.title.toLowerCase().includes("hackathon") ||
                    c.badge.toLowerCase().includes("participation")
                ).length,
              },
              {
                key: "technical" as const,
                label: "Courses & Training",
                icon: "ri-award-line",
                count: certifications.filter(
                  (c) =>
                    !c.title.toLowerCase().includes("hackathon") &&
                    !c.badge.toLowerCase().includes("participation")
                ).length,
              },
            ] as { key: "all" | "hackathon" | "technical"; label: string; icon: string | null; count: number }[]
          ).map((tab) => {
            const isSelected = activeFilter === tab.key;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveFilter(tab.key)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-montserrat font-medium transition-all duration-300 ${
                  isSelected
                    ? "bg-[#0891B2] text-white shadow-lg shadow-[#38BDF8]/35 border border-[#38BDF8]/60 scale-105"
                    : "glass-pill text-slate-300 hover:text-white hover:border-[#38BDF8]/40"
                }`}
              >
                {tab.icon && <i className={`${tab.icon} text-sm`} />}
                <span>{tab.label}</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/20 text-white">
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* ════════════════════════════════════════════════════════════════════════
            MODE 1: MOUNTAINS TOPOGRAPHIC MOTION SLIDER (pin.it/10sxhFgHK)
            - Topographic contour canvas
            - Alternating Left/Right framed Certificate Visual (ATM Card Size: 430x276)
            - Giant faded background index watermark (01..07)
            - Interactive SVG mountain-peak zigzag line selector at bottom
            - Double-click anywhere on the slide to Pause / Resume
            ════════════════════════════════════════════════════════════════════════ */}
        {viewMode === "3d" && activeItem ? (
          <div
            onDoubleClick={(e) => {
              e.stopPropagation();
              setIsPaused((prev) => !prev);
            }}
            className="relative rounded-[2rem] border border-white/10 bg-[#0A0C12]/90 backdrop-blur-2xl p-6 sm:p-10 md:p-12 overflow-hidden select-none shadow-2xl"
          >
            {/* Subtle SVG Topographic Contour Backdrop matching pin.it/10sxhFgHK */}
            <svg
              viewBox="0 0 1200 500"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none opacity-25"
            >
              <path d="M-50,120 Q220,40 460,140 T950,90 T1280,160" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
              <path d="M-50,210 Q280,110 540,220 T1020,170 T1280,250" fill="none" stroke="rgba(56,189,248,0.16)" strokeWidth="1" />
              <path d="M-50,310 Q240,230 510,330 T980,270 T1280,340" fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
              <path d="M-50,410 Q320,340 600,420 T1050,360 T1280,430" fill="none" stroke="rgba(124,58,237,0.16)" strokeWidth="1" />
            </svg>

            {/* Alternating Split Stage */}
            <div className="relative z-10 min-h-[300px] flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0, x: isImageLeft ? -36 : 36 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: isImageLeft ? 36 : -36 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className={`w-full flex flex-col ${
                    isImageLeft ? "lg:flex-row" : "lg:flex-row-reverse"
                  } items-center justify-between gap-8 lg:gap-12`}
                >
                  {/* Visual Side: ATM-Sized Certificate Card Frame + Giant Watermark Number */}
                  <div className="relative flex-shrink-0 flex items-center justify-center w-full lg:w-auto">
                    {/* Giant Background Index Watermark (e.g. 01, 02) */}
                    <span
                      className={`font-unbounded text-[7rem] sm:text-[9rem] font-extrabold text-white/[0.06] leading-none pointer-events-none absolute -top-10 ${
                        isImageLeft ? "-right-2 sm:-right-8" : "-left-2 sm:-left-8"
                      } select-none`}
                    >
                      {String(currentIndex + 1).padStart(2, "0")}
                    </span>

                    <div
                      className="relative w-[430px] max-w-full h-[276px] atm-size-card atm-size-card-active rounded-2xl overflow-hidden group/cert shadow-2xl cursor-pointer"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveCert(activeItem);
                      }}
                    >
                      {activeItem.image ? (
                        <img
                          src={activeItem.image}
                          alt={activeItem.title}
                          className="w-full h-full object-cover object-center group-hover/cert:scale-105 transition-transform duration-500"
                        />
                      ) : null}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#06070B]/85 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                        <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#06070B]/80 border border-[#38BDF8]/40 text-[#38BDF8]">
                          {activeItem.badge}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-montserrat text-white/90 bg-[#06070B]/75 px-3 py-1 rounded-full border border-white/15">
                          <i className="ri-eye-line text-[#38BDF8]" /> Expand
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Typographic Info Side */}
                  <div className="flex-1 text-left max-w-xl">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#38BDF8] block mb-2">
                      {activeItem.date} · {activeItem.badge}
                    </span>

                    <h3 className="font-unbounded text-2xl sm:text-3xl font-bold text-white leading-tight mb-3">
                      {activeItem.title}
                    </h3>

                    <p className="font-montserrat text-sm sm:text-base text-slate-300 mb-4 font-medium">
                      Issued by <span className="text-white">{activeItem.issuer}</span>
                    </p>

                    <div className="p-3.5 rounded-2xl bg-[#06070B]/70 border border-white/10 mb-5 flex items-center justify-between gap-3">
                      <span className="font-mono text-xs text-slate-300 truncate" title={activeItem.code}>
                        {activeItem.code}
                      </span>
                      <button
                        onClick={(e) => handleCopy(activeItem.id, activeItem.code, e)}
                        className="p-1.5 rounded-lg bg-white/5 hover:bg-[#38BDF8]/20 text-slate-300 hover:text-white transition-colors shrink-0"
                        title="Copy Credential ID"
                      >
                        {copiedId === activeItem.id ? (
                          <i className="ri-check-line text-emerald-400" />
                        ) : (
                          <i className="ri-file-copy-line" />
                        )}
                      </button>
                    </div>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveCert(activeItem);
                      }}
                      className="button-panda !py-2.5 !px-6 !text-xs"
                    >
                      <span>View Credential</span>
                      <i className="ri-arrow-right-up-line" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Interactive Mountain-Peak Zigzag Progress Line (pin.it/10sxhFgHK Signature) */}
            <div className="relative z-10 mt-10 pt-4">
              <div className="relative w-full h-20">
                <svg viewBox="0 0 1000 72" preserveAspectRatio="none" className="w-full h-full overflow-visible">
                  <polyline
                    points={polylinePoints}
                    fill="none"
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="1.5"
                  />
                  {points.map((pt, i) => {
                    const isActive = i === currentIndex;
                    return (
                      <g
                        key={filteredCerts[i].id}
                        onClick={(e) => {
                          e.stopPropagation();
                          setCurrentIndex(i);
                        }}
                        className="cursor-pointer group"
                      >
                        <text
                          x={pt.x}
                          y={pt.y - 12}
                          textAnchor="middle"
                          className={`font-mono transition-all ${
                            isActive ? "fill-white font-bold text-[16px]" : "fill-slate-400 text-[11px] group-hover:fill-[#38BDF8]"
                          }`}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </text>
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={isActive ? 5 : 3}
                          className={
                            isActive
                              ? "fill-[#38BDF8] stroke-white stroke-2"
                              : "fill-slate-500 group-hover:fill-[#38BDF8]"
                          }
                        />
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {isPaused && (
              <div className="flex justify-center mt-2">
                <span className="text-[11px] font-mono px-3 py-1 rounded-full glass-pill text-[#38BDF8] border-[#38BDF8]/40">
                  Paused · Double-click slide to continue
                </span>
              </div>
            )}
          </div>
        ) : (
          /* ══════════════════════════════════════════════════
              MODE 2: STATIC 3-COLUMN GRID VIEW
              ══════════════════════════════════════════════════ */
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredCerts.map((cert) => (
              <article
                key={cert.id}
                onClick={() => setActiveCert(cert)}
                className="glass-panel p-7 flex flex-col justify-between cursor-pointer group"
              >
                <div className="relative z-10 mb-4 flex items-center justify-between">
                  <span className="font-montserrat text-[11px] font-semibold px-3 py-1 rounded-full bg-[#0891B2]/25 text-[#38BDF8] border border-[#0891B2]/50">
                    {cert.badge}
                  </span>

                  <div className="flex items-center gap-1 text-amber-400 text-sm">
                    <i className="ri-star-fill" />
                    <i className="ri-star-fill" />
                    <i className="ri-star-fill" />
                    <i className="ri-star-fill" />
                    <i className="ri-star-fill" />
                  </div>
                </div>

                {cert.image && (
                  <div className="relative h-44 rounded-2xl overflow-hidden border border-white/10 mb-5 bg-black/60 group/img">
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-full h-full object-cover object-center group-hover/img:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity bg-black/50 backdrop-blur-[2px]">
                      <span className="flex items-center gap-2 px-4 py-2 rounded-full bg-void border border-first/50 text-xs font-montserrat text-white shadow-xl">
                        <i className="ri-eye-line text-first" /> Click to Expand
                      </span>
                    </div>
                  </div>
                )}

                <div className="relative z-10 flex-1 flex flex-col justify-between mb-4">
                  <div>
                    <h3 className="font-unbounded text-base sm:text-lg font-bold text-white mb-2 leading-snug group-hover:text-[#38BDF8] transition-colors line-clamp-2">
                      {cert.title}
                    </h3>

                    <p className="font-montserrat text-xs text-[#38BDF8] font-medium mb-1">
                      {cert.issuer}
                    </p>

                    <p className="font-montserrat text-xs text-slate-400 mb-4">
                      {cert.date}
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-void border border-white/[0.06] flex items-center justify-between text-xs font-montserrat">
                    <div className="min-w-0 pr-2">
                      <span className="text-[10px] text-slate-500 block uppercase">Identifier:</span>
                      <span className="text-slate-300 truncate block text-[11px]" title={cert.code}>
                        {cert.code}
                      </span>
                    </div>

                    <button
                      onClick={(e) => handleCopy(cert.id, cert.code, e)}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-[#38BDF8]/20 text-slate-400 hover:text-white transition-colors shrink-0"
                      title="Copy Certificate Identifier"
                    >
                      {copiedId === cert.id ? (
                        <i className="ri-check-line text-emerald-400 text-base" />
                      ) : (
                        <i className="ri-file-copy-line text-base" />
                      )}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Expanded Certificate Modal Lightbox */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] flex items-center justify-center p-4 md:p-6 bg-black/90 backdrop-blur-md"
            onClick={() => setActiveCert(null)}
          >
            <motion.div
              initial={{ scale: 0.92, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 20 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto glass-panel rounded-[2.5rem] p-6 sm:p-8 shadow-2xl text-left !border-[#38BDF8]/60"
              style={{
                boxShadow: "0 0 65px rgba(56, 189, 248, 0.35)",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveCert(null)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full bg-void hover:bg-[#38BDF8]/20 border border-white/10 text-slate-300 hover:text-white flex items-center justify-center transition-all"
                aria-label="Close modal"
              >
                <i className="ri-close-line text-xl" />
              </button>

              <div className="mb-6 pr-10">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-montserrat text-xs uppercase tracking-wider px-3 py-1 rounded-full bg-[#0891B2]/25 border border-[#0891B2]/50 text-[#38BDF8] font-semibold">
                    {activeCert.badge}
                  </span>
                  <span className="font-montserrat text-xs text-slate-400">{activeCert.date}</span>
                </div>
                <h3 className="font-unbounded text-2xl sm:text-3xl font-bold text-white">
                  {activeCert.title}
                </h3>
                <p className="font-montserrat text-sm text-[#38BDF8] font-medium mt-1">
                  {activeCert.issuer}
                </p>
              </div>

              {activeCert.image && (
                <div className="rounded-2xl overflow-hidden border border-white/15 mb-6 bg-black shadow-2xl flex items-center justify-center max-h-[55vh]">
                  <img
                    src={activeCert.image}
                    alt={activeCert.title}
                    className="w-full h-auto max-h-[55vh] object-contain"
                  />
                </div>
              )}

              <div className="p-4 rounded-2xl bg-void border border-white/10 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-montserrat">
                <div>
                  <span className="text-slate-400 block mb-0.5">Official Verification ID:</span>
                  <span className="font-mono text-white text-sm font-semibold select-all">
                    {activeCert.code}
                  </span>
                </div>

                <button
                  onClick={(e) => handleCopy(activeCert.id, activeCert.code, e)}
                  className="button-secondary-panda inline-flex items-center gap-2 text-xs py-2 px-4 self-start sm:self-auto"
                >
                  {copiedId === activeCert.id ? (
                    <>
                      <i className="ri-check-line text-emerald-400" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <i className="ri-file-copy-line" />
                      <span>Copy ID</span>
                    </>
                  )}
                </button>
              </div>

              <div className="pt-4 border-t border-white/10 flex justify-end">
                <button
                  onClick={() => setActiveCert(null)}
                  className="button-panda inline-flex items-center gap-2 text-xs"
                >
                  <span>Close Viewer</span>
                  <i className="ri-close-line" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
