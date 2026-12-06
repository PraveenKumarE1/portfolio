import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { certifications } from "../../data/portfolio";

const AUTOPLAY_INTERVAL = 2800; // 2.8 seconds per slide

export default function Certifications() {
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [activeCert, setActiveCert] = useState<(typeof certifications)[0] | null>(null);
  const [activeFilter, setActiveFilter] = useState<"all" | "hackathon" | "technical">("all");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewMode, setViewMode] = useState<"3d" | "grid">("3d");
  const [isPaused, setIsPaused] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [mouseTilt, setMouseTilt] = useState<number>(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const currentX = e.touches[0].clientX;
    const diff = currentX - touchStartX;
    setMouseTilt((diff / 400) * 15);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const endX = e.changedTouches[0].clientX;
    const diff = endX - touchStartX;
    if (diff > 40) {
      handlePrev();
    } else if (diff < -40) {
      handleNext();
    }
    setTouchStartX(null);
    setMouseTilt(0);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normalizedX = (e.clientX - rect.left) / rect.width - 0.5;
    setMouseTilt(normalizedX * 14);
  };

  const handleMouseLeave = () => {
    setMouseTilt(0);
  };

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

  // Reset index when filter changes
  useEffect(() => {
    setCurrentIndex(0);
  }, [activeFilter]);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : filteredCerts.length - 1));
  }, [filteredCerts.length]);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev < filteredCerts.length - 1 ? prev + 1 : 0));
  }, [filteredCerts.length]);

  // Autoplay timer - automatic rotation for all time (3 second intervals)
  useEffect(() => {
    if (viewMode !== "3d" || isPaused || filteredCerts.length <= 1) {
      return;
    }
    const timer = setInterval(() => {
      handleNext();
    }, AUTOPLAY_INTERVAL);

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

  return (
    <section id="certifications" className="relative py-24 bg-void overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 -right-32 w-96 h-96 bg-[#1B2A59]/25 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 -left-32 w-96 h-96 bg-[#3A548C]/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6 text-left">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-unbounded text-first-light tracking-widest uppercase block">
                // 05 · ACCREDITATIONS
              </span>
              <span className="text-slate-600">|</span>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-montserrat glass-pill bg-[#1B2A59]/20 border-[#1B2A59]/50 text-first-light font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>Verified Credentials</span>
              </span>
            </div>

            <h2 className="font-unbounded text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-[1.2]">
              Verified <span className="text-first-light">Credentials</span>
              <br />
              &amp; Achievements
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end gap-3">
            <p className="font-montserrat text-sm text-slate-400 max-w-md md:text-right">
              Official academic honors, hackathon awards, and technical certifications. Rotate left &amp; right.
            </p>

            {/* View Mode Switcher */}
            <div className="flex items-center gap-2 glass-pill p-1 rounded-full">
              <button
                onClick={() => setViewMode("3d")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-montserrat transition-all ${
                  viewMode === "3d" ? "bg-first text-white shadow-md shadow-first/30" : "text-slate-400 hover:text-white"
                }`}
              >
                <i className="ri-compass-3-line" />
                <span>3D Carousel</span>
              </button>
              <button
                onClick={() => setViewMode("grid")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-montserrat transition-all ${
                  viewMode === "grid" ? "bg-first text-white shadow-md shadow-first/30" : "text-slate-400 hover:text-white"
                }`}
              >
                <i className="ri-grid-fill" />
                <span>Grid View</span>
              </button>
            </div>
          </div>
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex flex-wrap gap-2.5 mb-12">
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
                    ? "bg-first text-white shadow-lg shadow-first/40 border border-first scale-105"
                    : "bg-container border border-white/[0.08] text-slate-300 hover:text-white hover:border-first/40"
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

        {/* ══════════════════════════════════════════════════
            MODE 1: 3D ATM CARD CAROUSEL (Credentials Edition)
            ══════════════════════════════════════════════════ */}
        {viewMode === "3d" ? (
          <div 
            className="relative py-6 select-none touch-pan-y cursor-grab active:cursor-grabbing"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <div 
              className="relative w-full h-[330px] sm:h-[360px] flex items-center justify-center overflow-visible"
              style={{ perspective: "1300px" }}
            >
              {filteredCerts.map((cert, idx) => {
                const offset = idx - currentIndex;
                const total = filteredCerts.length;

                let wrappedOffset = offset;
                if (wrappedOffset > total / 2) wrappedOffset -= total;
                if (wrappedOffset < -total / 2) wrappedOffset += total;

                const isCurrent = wrappedOffset === 0;
                const isVisible = Math.abs(wrappedOffset) <= 3;

                if (!isVisible) return null;

                const translateX = wrappedOffset * 265;
                const translateZ = -Math.abs(wrappedOffset) * 165;
                const rotateY = wrappedOffset * -28;
                const scale = Math.max(0.72, 1 - Math.abs(wrappedOffset) * 0.12);
                const opacity = Math.max(0.2, 1 - Math.abs(wrappedOffset) * 0.26);
                const zIndex = 50 - Math.abs(wrappedOffset) * 10;

                return (
                  <motion.div
                    key={cert.id}
                    onClick={() => {
                      if (!isCurrent) {
                        setCurrentIndex(idx);
                      }
                    }}
                    animate={{
                      x: translateX,
                      z: translateZ,
                      rotateY: rotateY + mouseTilt,
                      scale: scale,
                      opacity: opacity,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 250,
                      damping: 26,
                    }}
                    style={{
                      position: "absolute",
                      width: "430px",
                      maxWidth: "90vw",
                      height: "276px",
                      zIndex: zIndex,
                      transformStyle: "preserve-3d",
                      cursor: isCurrent ? "default" : "pointer",
                    }}
                    className="flex flex-col justify-between"
                  >
                    <div 
                      onClick={() => {
                        if (isCurrent) setActiveCert(cert);
                      }}
                      className={`relative w-full h-full atm-card rounded-[1.5rem] p-6 overflow-hidden transition-all duration-300 flex flex-col justify-between ${
                        isCurrent 
                          ? "atm-card-active ring-1 ring-[#EAE6DF]/25 cursor-pointer" 
                          : "filter brightness-90 hover:brightness-100"
                      }`}
                    >
                      {/* Holographic Cobalt/Indigo Sheen */}
                      <div 
                        className="absolute -right-16 -top-16 w-56 h-56 rounded-full pointer-events-none"
                        style={{
                          background: "radial-gradient(circle, rgba(58,84,140,0.42) 0%, rgba(27,42,89,0.18) 55%, transparent 75%)",
                          filter: "blur(32px)",
                        }}
                      />
                      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#EAE6DF]/35 to-transparent pointer-events-none" />

                      {/* Top Row: EMV Chip + Badge + Verified Seal */}
                      <div className="relative z-10 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <div
                            className="w-9 h-6 rounded-md border border-[#EAE6DF]/40 relative overflow-hidden flex items-center justify-center shrink-0"
                            style={{
                              background: "linear-gradient(135deg, #EAE6DF 0%, #9E9B95 45%, #3A548C 100%)",
                            }}
                          >
                            <div className="absolute inset-x-0 top-1/2 h-[1px] bg-[#050505]/40" />
                            <div className="absolute inset-y-0 left-1/3 w-[1px] bg-[#050505]/40" />
                          </div>
                          <i className="ri-wifi-line rotate-90 text-sm text-[#EAE6DF]/60" />
                          <span className="font-unbounded text-[9px] sm:text-[10px] tracking-wider uppercase px-2.5 py-1 rounded-full bg-[#1B2A59]/80 text-[#FFFFFF] border border-[#3A548C] truncate max-w-[190px]">
                            {cert.badge}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-0.5 text-[#EAE6DF] text-xs shrink-0">
                          <i className="ri-verified-badge-fill text-[#7E9AD6] text-base" />
                        </div>
                      </div>

                      {/* Middle Row: Certificate Thumbnail Security Window + Title/Issuer */}
                      <div className="relative z-10 flex items-center gap-4 my-auto py-1">
                        {cert.image && (
                          <div className="w-24 sm:w-28 h-16 sm:h-20 rounded-xl overflow-hidden border border-[#EAE6DF]/25 bg-[#050505] shrink-0 group/img relative shadow-lg">
                            <img
                              src={cert.image}
                              alt={cert.title}
                              className="w-full h-full object-cover object-center group-hover/img:scale-105 transition-transform duration-300"
                            />
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity bg-black/60">
                              <i className="ri-eye-line text-[#FFFFFF] text-sm" />
                            </div>
                          </div>
                        )}

                        <div className="min-w-0 flex-1 text-left">
                          <span className="font-mono text-[10px] tracking-[0.16em] text-[#EAE6DF]/55 block truncate mb-0.5">
                            CERT •••• {String(cert.id).padStart(4, "0")} · {cert.date}
                          </span>
                          <h3 className="font-unbounded text-sm sm:text-base font-bold text-[#FFFFFF] leading-snug line-clamp-2 mb-1">
                            {cert.title}
                          </h3>
                          <p className="font-montserrat text-[11px] text-[#7E9AD6] font-medium truncate">
                            {cert.issuer}
                          </p>
                        </div>
                      </div>

                      {/* Bottom Row: Cardholder + Copy Serial + View */}
                      <div className="relative z-10 pt-2.5 border-t border-[#EAE6DF]/12 flex items-end justify-between gap-3">
                        <div className="min-w-0">
                          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#EAE6DF]/50 block">
                            PRAVEEN KUMAR E
                          </span>
                          <span className="font-mono text-[10px] text-[#EAE6DF]/85 truncate block mt-0.5" title={cert.code}>
                            {cert.code}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            onClick={(e) => handleCopy(cert.id, cert.code, e)}
                            className="p-1.5 rounded-full bg-[#050505]/80 border border-[#EAE6DF]/20 text-[#EAE6DF] hover:border-[#3A548C] hover:text-[#FFFFFF] transition-colors"
                            title="Copy Certificate Identifier"
                          >
                            {copiedId === cert.id ? (
                              <i className="ri-check-line text-emerald-400 text-xs" />
                            ) : (
                              <i className="ri-file-copy-line text-xs" />
                            )}
                          </button>

                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveCert(cert);
                            }}
                            className="inline-flex items-center gap-1 py-1.5 px-3 rounded-full bg-gradient-to-r from-[#1B2A59] to-[#3A548C] border border-[#EAE6DF]/30 text-[10px] font-montserrat text-[#FFFFFF] hover:scale-105 transition-all"
                          >
                            <i className="ri-eye-line" />
                            <span>View</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Carousel Navigation Bar (Left / Right controls, auto-slide progress, and pause toggle) */}
            <div className="flex flex-col items-center gap-3 mt-8">
              <div className="flex items-center justify-center gap-6">
                <button
                  onClick={handlePrev}
                  aria-label="Previous certificate"
                  className="w-12 h-12 rounded-full bg-container border border-white/15 text-white hover:border-first hover:bg-first/20 flex items-center justify-center transition-all shadow-lg shadow-black/40 hover:scale-110"
                >
                  <i className="ri-arrow-left-s-line text-2xl" />
                </button>

                {/* Position indicator */}
                <div className="flex items-center gap-2">
                  <span className="font-unbounded text-sm font-bold text-white">
                    {String(currentIndex + 1).padStart(2, "0")}
                  </span>
                  <span className="text-slate-600 font-montserrat">/</span>
                  <span className="font-montserrat text-xs text-slate-400">
                    {String(filteredCerts.length).padStart(2, "0")}
                  </span>
                </div>

                <button
                  onClick={handleNext}
                  aria-label="Next certificate"
                  className="w-12 h-12 rounded-full bg-container border border-white/15 text-white hover:border-first hover:bg-first/20 flex items-center justify-center transition-all shadow-lg shadow-black/40 hover:scale-110"
                >
                  <i className="ri-arrow-right-s-line text-2xl" />
                </button>
              </div>

              {/* Autoplay status bar & pause toggle */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setIsPaused(!isPaused)}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 hover:border-first/40 text-[11px] font-montserrat text-slate-400 hover:text-white transition-all"
                  title={isPaused ? "Resume autoplay" : "Pause autoplay"}
                >
                  <i className={isPaused ? "ri-play-fill text-first" : "ri-pause-fill text-first"} />
                  <span>{isPaused ? "Paused" : "Auto-rotating (2.8s)"}</span>
                </button>
                <span className="text-slate-600 text-xs">·</span>
                <span className="text-slate-500 font-montserrat text-[11px]">Continuous · Touch &amp; Mouse Reactive</span>
              </div>
            </div>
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
                  <span className="font-montserrat text-[11px] font-semibold px-3 py-1 rounded-full bg-[#1B2A59]/25 text-first-light border border-[#1B2A59]/50">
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
                    <span className="font-montserrat text-[10px] text-slate-400 block mb-1">
                      RECIPIENT: <b className="text-white">PRAVEEN KUMAR E</b>
                    </span>

                    <h3 className="font-unbounded text-base sm:text-lg font-bold text-white mb-2 leading-snug group-hover:text-first transition-colors line-clamp-2">
                      {cert.title}
                    </h3>

                    <p className="font-montserrat text-xs text-first-light font-medium mb-1">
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
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-first/20 text-slate-400 hover:text-white transition-colors shrink-0"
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

                <div className="relative z-10 pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-montserrat">
                  <span className="text-slate-400 flex items-center gap-1.5">
                    <i className="ri-shield-check-fill text-emerald-400 text-sm" /> Verified
                  </span>

                  <span className="text-first font-semibold flex items-center gap-1">
                    <i className="ri-checkbox-circle-fill text-sm" /> Active Record
                  </span>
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
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto glass-panel rounded-[2.5rem] p-6 sm:p-8 shadow-2xl text-left !border-[#1B2A59]/70"
              style={{
                boxShadow: "0 0 65px rgba(27, 42, 89, 0.45)",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveCert(null)}
                className="absolute top-6 right-6 w-10 h-10 rounded-full bg-void hover:bg-first/20 border border-white/10 text-slate-300 hover:text-white flex items-center justify-center transition-all"
                aria-label="Close modal"
              >
                <i className="ri-close-line text-xl" />
              </button>

              <div className="mb-6 pr-10">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-montserrat text-xs uppercase tracking-wider px-3 py-1 rounded-full bg-[#1B2A59]/25 border border-[#1B2A59]/50 text-first-light font-semibold">
                    {activeCert.badge}
                  </span>
                  <span className="font-montserrat text-xs text-slate-400">{activeCert.date}</span>
                </div>
                <h3 className="font-unbounded text-2xl sm:text-3xl font-bold text-white">
                  {activeCert.title}
                </h3>
                <p className="font-montserrat text-sm text-first-light font-medium mt-1">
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
