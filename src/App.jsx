import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import {
  Aperture,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Plane,
  Bike,
  CloudSun,
  Sparkles,
  FolderOpen,
  ZoomIn,
  ArrowUp
} from 'lucide-react';
import { photos, categories } from './data/photos';

const BATCH_SIZE = 16;

function GalleryPhotoCard({ photo, index, isNewlyRevealed, onOpen }) {
  const [isReady, setIsReady] = useState(false);
  const [hasError, setHasError] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    setIsReady(false);
    setHasError(false);

    const img = imgRef.current;
    if (!img) return;

    let cancelled = false;

    const markReady = () => {
      if (cancelled) return;
      if (typeof img.decode === 'function') {
        img
          .decode()
          .then(() => {
            if (!cancelled) setIsReady(true);
          })
          .catch(() => {
            if (!cancelled) setIsReady(true);
          });
      } else {
        setIsReady(true);
      }
    };

    if (img.complete) {
      if (img.naturalWidth > 0) {
        markReady();
      } else {
        setHasError(true);
      }
    }

    return () => {
      cancelled = true;
    };
  }, [photo.src]);

  const handleLoad = () => {
    const img = imgRef.current;
    if (img && img.naturalWidth === 0) {
      setHasError(true);
      return;
    }
    if (img && typeof img.decode === 'function') {
      img
        .decode()
        .then(() => setIsReady(true))
        .catch(() => setIsReady(true));
    } else {
      setIsReady(true);
    }
  };

  const handleError = () => {
    setHasError(true);
    setIsReady(true);
  };

  const fadeDelay = isNewlyRevealed ? `${Math.min(index % BATCH_SIZE, 8) * 30}ms` : '0ms';

  return (
    <div
      onClick={() => onOpen(index)}
      className="group relative rounded-xl overflow-hidden bg-zinc-950 border border-zinc-900 hover:border-zinc-700 cursor-pointer transition-colors duration-300"
    >
      {!isReady && !hasError && (
        <div className="w-full h-60 bg-zinc-950 animate-pulse" />
      )}

      {hasError ? (
        <div className="w-full h-56 flex flex-col items-center justify-center p-4 text-center bg-zinc-950 text-zinc-500">
          <span className="text-[11px] font-mono text-zinc-400">{photo.title}</span>
          <span className="text-[10px] font-mono text-zinc-600 mt-1">IMAGE UNAVAILABLE</span>
        </div>
      ) : (
        <div className="overflow-hidden">
          <img
            ref={imgRef}
            src={photo.src}
            alt={photo.title}
            loading="eager"
            decoding="async"
            onLoad={handleLoad}
            onError={handleError}
            style={{ transitionDelay: isReady ? fadeDelay : '0ms' }}
            className={`w-full h-auto block object-cover transition-opacity duration-500 ease-out ${
              isReady ? 'opacity-100' : 'opacity-0 h-0'
            }`}
          />
          {isReady && (
            <div
              aria-hidden="true"
              className="hidden"
            />
          )}
        </div>
      )}

      <div
        className={`pointer-events-none ${
          isReady ? 'opacity-100' : 'opacity-0'
        } transition-opacity duration-500`}
      >
        <div
          style={{
            backgroundImage: `url("${photo.src}")`,
          }}
          className="hidden"
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out flex flex-col justify-between p-3.5">
        <div className="flex justify-end">
          <span className="p-1.5 rounded-md bg-black/80 border border-zinc-800 text-zinc-200">
            <Maximize2 className="w-3.5 h-3.5" />
          </span>
        </div>

        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-sky-400">
            {photo.category}
          </span>
          <h3 className="text-sm font-semibold text-white leading-snug">
            {photo.title}
          </h3>
          <div className="mt-1 text-[10px] text-zinc-400 font-mono">
            {photo.specs}
          </div>
        </div>
      </div>
    </div>
  );
}

function SmoothZoomPhotoCard({ photo, index, isNewlyRevealed, onOpen }) {
  const [isReady, setIsReady] = useState(false);
  const [hasError, setHasError] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    setIsReady(false);
    setHasError(false);

    const img = imgRef.current;
    if (!img) return;

    let cancelled = false;

    const markReady = () => {
      if (cancelled) return;
      if (typeof img.decode === 'function') {
        img
          .decode()
          .then(() => {
            if (!cancelled) setIsReady(true);
          })
          .catch(() => {
            if (!cancelled) setIsReady(true);
          });
      } else {
        setIsReady(true);
      }
    };

    if (img.complete) {
      if (img.naturalWidth > 0) {
        markReady();
      } else {
        setHasError(true);
      }
    }

    return () => {
      cancelled = true;
    };
  }, [photo.src]);

  const handleLoad = () => {
    const img = imgRef.current;
    if (img && img.naturalWidth === 0) {
      setHasError(true);
      return;
    }
    if (img && typeof img.decode === 'function') {
      img
        .decode()
        .then(() => setIsReady(true))
        .catch(() => setIsReady(true));
    } else {
      setIsReady(true);
    }
  };

  const handleError = () => {
    setHasError(true);
    setIsReady(true);
  };

  const fadeDelay = isNewlyRevealed ? `${Math.min(index % BATCH_SIZE, 8) * 30}ms` : '0ms';

  return (
    <div
      onClick={() => onOpen(index)}
      className="group relative rounded-xl overflow-hidden bg-zinc-950 border border-zinc-900 hover:border-zinc-700 cursor-pointer transition-colors duration-300"
    >
      {!isReady && !hasError && (
        <div className="w-full h-60 bg-zinc-950 animate-pulse" />
      )}

      {hasError ? (
        <div className="w-full h-56 flex flex-col items-center justify-center p-4 text-center bg-zinc-950 text-zinc-500">
          <span className="text-[11px] font-mono text-zinc-400">{photo.title}</span>
          <span className="text-[10px] font-mono text-zinc-600 mt-1">IMAGE UNAVAILABLE</span>
        </div>
      ) : (
        <div className="overflow-hidden">
          <img
            ref={imgRef}
            src={photo.src}
            alt={photo.title}
            loading="eager"
            decoding="async"
            onLoad={handleLoad}
            onError={handleError}
            style={{
              opacity: isReady ? 1 : 0,
              transitionProperty: 'opacity',
              transitionDuration: '450ms',
              transitionTimingFunction: 'ease-out',
              transitionDelay: isReady ? fadeDelay : '0ms',
            }}
            className="w-full h-auto block object-cover"
          />
          <div
            style={{
              transitionProperty: 'transform',
              transitionDuration: '600ms',
              transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className={`${isReady ? 'block' : 'hidden'} group-hover:scale-[1.04]`}
          >
            <img
              src={photo.src}
              alt=""
              aria-hidden="true"
              decoding="async"
              className="w-full h-auto block object-cover opacity-0 pointer-events-none select-none h-0"
            />
          </div>
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out flex flex-col justify-between p-3.5">
        <div className="flex justify-end">
          <span className="p-1.5 rounded-md bg-black/80 border border-zinc-800 text-zinc-200">
            <Maximize2 className="w-3.5 h-3.5" />
          </span>
        </div>

        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-sky-400">
            {photo.category}
          </span>
          <h3 className="text-sm font-semibold text-white leading-snug">
            {photo.title}
          </h3>
          <div className="mt-1 text-[10px] text-zinc-400 font-mono">
            {photo.specs}
          </div>
        </div>
      </div>
    </div>
  );
}

function MasonryGalleryGrid({ displayedPhotos, previousVisibleCount, onOpen }) {
  const [colCount, setColCount] = useState(() => {
    if (typeof window === 'undefined') return 4;
    if (window.innerWidth >= 1280) return 4;
    if (window.innerWidth >= 768) return 3;
    if (window.innerWidth >= 640) return 2;
    return 1;
  });

  useEffect(() => {
    const updateColumns = () => {
      if (window.innerWidth >= 1280) setColCount(4);
      else if (window.innerWidth >= 768) setColCount(3);
      else if (window.innerWidth >= 640) setColCount(2);
      else setColCount(1);
    };
    window.addEventListener('resize', updateColumns, { passive: true });
    return () => window.removeEventListener('resize', updateColumns);
  }, []);

  const columns = Array.from({ length: colCount }, () => []);
  displayedPhotos.forEach((photo, index) => {
    columns[index % colCount].push({ photo, index });
  });

  return (
    <div
      style={{ gridTemplateColumns: `repeat(${colCount}, minmax(0, 1fr))` }}
      className="grid gap-4 items-start"
    >
      {columns.map((columnItems, colIdx) => (
        <div key={colIdx} className="flex flex-col gap-4 min-w-0">
          {columnItems.map(({ photo, index }) => (
            <GalleryZoomItem
              key={photo.id}
              photo={photo}
              index={index}
              isNewlyRevealed={previousVisibleCount > 0 && index >= previousVisibleCount}
              onOpen={onOpen}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

function GalleryZoomItem({ photo, index, isNewlyRevealed, onOpen }) {
  const [isReady, setIsReady] = useState(false);
  const [hasError, setHasError] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    setIsReady(false);
    setHasError(false);

    const img = imgRef.current;
    if (!img) return;

    let cancelled = false;

    const markReady = () => {
      if (cancelled) return;
      if (typeof img.decode === 'function') {
        img
          .decode()
          .then(() => {
            if (!cancelled) setIsReady(true);
          })
          .catch(() => {
            if (!cancelled) setIsReady(true);
          });
      } else {
        setIsReady(true);
      }
    };

    if (img.complete) {
      if (img.naturalWidth > 0) {
        markReady();
      } else {
        setHasError(true);
      }
    }

    return () => {
      cancelled = true;
    };
  }, [photo.src]);

  const handleLoad = () => {
    const img = imgRef.current;
    if (img && img.naturalWidth === 0) {
      setHasError(true);
      return;
    }
    if (img && typeof img.decode === 'function') {
      img
        .decode()
        .then(() => setIsReady(true))
        .catch(() => setIsReady(true));
    } else {
      setIsReady(true);
    }
  };

  const handleError = () => {
    setHasError(true);
    setIsReady(true);
  };

  const fadeDelay = isNewlyRevealed ? `${Math.min(index % BATCH_SIZE, 8) * 30}ms` : '0ms';

  return (
    <div
      onClick={() => onOpen(index)}
      className="group relative rounded-xl overflow-hidden bg-zinc-950 border border-zinc-900 hover:border-zinc-700 cursor-pointer transition-colors duration-300"
    >
      {!isReady && !hasError && (
        <div className="w-full h-60 bg-zinc-950 animate-pulse" />
      )}

      {hasError ? (
        <div className="w-full h-56 flex flex-col items-center justify-center p-4 text-center bg-zinc-950 text-zinc-500">
          <span className="text-[11px] font-mono text-zinc-400">{photo.title}</span>
          <span className="text-[10px] font-mono text-zinc-600 mt-1">IMAGE UNAVAILABLE</span>
        </div>
      ) : (
        <div className="overflow-hidden">
          <img
            ref={imgRef}
            src={photo.src}
            alt={photo.title}
            loading="eager"
            decoding="async"
            onLoad={handleLoad}
            onError={handleError}
            style={{
              opacity: isReady ? 1 : 0,
              transitionProperty: 'opacity, transform',
              transitionDuration: '450ms, 650ms',
              transitionTimingFunction: 'ease-out, cubic-bezier(0.22, 1, 0.36, 1)',
              transitionDelay: isReady ? `${fadeDelay}, 0ms` : '0ms, 0ms',
            }}
            className="w-full h-auto block object-cover group-hover:scale-[1.04]"
          />
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-out flex flex-col justify-between p-3.5">
        <div className="flex justify-end">
          <span className="p-1.5 rounded-md bg-black/80 border border-zinc-800 text-zinc-200">
            <Maximize2 className="w-3.5 h-3.5" />
          </span>
        </div>

        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-sky-400">
            {photo.category}
          </span>
          <h3 className="text-sm font-semibold text-white leading-snug">
            {photo.title}
          </h3>
          <div className="mt-1 text-[10px] text-zinc-400 font-mono">
            {photo.specs}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [visibleCount, setVisibleCount] = useState(BATCH_SIZE);
  const [previousVisibleCount, setPreviousVisibleCount] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [currentTime, setCurrentTime] = useState(() => new Date());
  const [showScrollTop, setShowScrollTop] = useState(false);
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 1.15,
      touchMultiplier: 1.35,
    });
    lenisRef.current = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 350);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 0.9 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectCategory = (cat) => {
    setSelectedCategory(cat);
    setPreviousVisibleCount(0);
    setVisibleCount(cat === 'All' ? BATCH_SIZE : photos.length);
    setLightboxIndex(null);
  };

  const handleLoadMore = () => {
    setPreviousVisibleCount(visibleCount);
    setVisibleCount((prev) => prev + BATCH_SIZE);
  };

  const formattedClock = currentTime.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const filteredPhotos =
    selectedCategory === 'All'
      ? photos
      : photos.filter((photo) => photo.category === selectedCategory);

  const displayedPhotos = filteredPhotos.slice(0, visibleCount);
  const hasMorePhotos = displayedPhotos.length < filteredPhotos.length;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, displayedPhotos.length]);

  const handleNext = () => {
    setLightboxIndex((prev) => (prev + 1) % displayedPhotos.length);
  };

  const handlePrev = () => {
    setLightboxIndex((prev) => (prev - 1 + displayedPhotos.length) % displayedPhotos.length);
  };

  const projects = [
    {
      name: 'AeroAM',
      url: 'https://aeroam.onrender.com',
      desc: 'Aviation tracking, aircraft spotting logs, and aerospace telemetry.',
      icon: Plane,
      accent: 'hover:border-sky-500/40 text-sky-400',
    },
    {
      name: 'AMVelo',
      url: 'https://amvelo.onrender.com',
      desc: 'Cycling routes, ride analytics, and endurance performance hub.',
      icon: Bike,
      accent: 'hover:border-emerald-500/40 text-emerald-400',
    },
    {
      name: 'AMWeather',
      url: 'https://amweather.onrender.com',
      desc: 'Live meteorological data, forecasts, and atmospheric conditions.',
      icon: CloudSun,
      accent: 'hover:border-amber-500/40 text-amber-400',
    },
  ];

  return (
    <div className="min-h-screen bg-black text-zinc-100 relative overflow-x-hidden">
      {/* AMOLED Top Bar with Centered Small Monospace Clock */}
      <header className="sticky top-0 z-40 bg-black/95 border-b border-zinc-900">
        <div className="w-full px-4 sm:px-6 lg:px-8 h-14 grid grid-cols-3 items-center gap-4">
          <a href="#" className="flex items-center gap-2.5 group justify-self-start">
            <img
              src="/AMCAM.png"
              alt="AMPhotography Logo"
              decoding="async"
              className="h-7 w-7 object-cover rounded-full border border-zinc-800 group-hover:border-sky-400/60 transition-colors"
            />
            <span className="font-semibold tracking-tight text-sm text-white">
              AMPhotography
            </span>
          </a>

          <div
            aria-label="Current time"
            className="justify-self-center px-2.5 py-1 rounded-md bg-zinc-950 border border-zinc-800/90 font-mono text-[11px] tracking-wider text-zinc-200 tabular-nums"
          >
            {formattedClock}
          </div>

          <nav className="hidden md:flex items-center gap-6 text-xs font-mono text-zinc-400 justify-self-end">
            <a href="#gallery" className="hover:text-white transition-colors">
              GALLERY [{photos.length}]
            </a>
            <a href="#about" className="hover:text-white transition-colors">
              GEAR & ABOUT
            </a>
            <a href="#network" className="hover:text-white transition-colors">
              NETWORK
            </a>
          </nav>
        </div>
      </header>

      {/* Centered Banner Showcase + Minimalist Camera Specs */}
      <section className="relative z-10 w-full px-4 sm:px-6 lg:px-8 py-7 border-b border-zinc-900/80 flex flex-col items-center justify-center gap-3.5">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="p-1.5 rounded-2xl bg-black border border-zinc-800/90 shadow-2xl"
        >
          <img
            src="/AMCAMBANNER.png"
            alt="AMPhotography Banner"
            decoding="async"
            className="w-full max-w-[751px] h-auto object-contain rounded-xl"
          />
        </motion.div>

        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] font-mono text-zinc-400">
          <span className="text-zinc-200">LUMIX FZ82D</span>
          <span className="text-zinc-700">•</span>
          <span>60x ZOOM (20–1200mm)</span>
          <span className="text-zinc-700">•</span>
          <span>f/2.8–5.9</span>
        </div>
      </section>

      {/* Dense 4-Column Desktop Gallery Section */}
      <section id="gallery" className="relative z-10 w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex flex-wrap items-center gap-1.5">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              const count =
                cat === 'All'
                  ? photos.length
                  : photos.filter((p) => p.category === cat).length;

              return (
                <button
                  key={cat}
                  onClick={() => handleSelectCategory(cat)}
                  className={`relative px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-2 cursor-pointer ${
                    active ? 'text-white' : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {active && (
                    <motion.div
                      layoutId="activeFilterPill"
                      transition={{ type: 'spring', stiffness: 450, damping: 35 }}
                      className="absolute inset-0 bg-zinc-900 border border-zinc-700/80 rounded-lg"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                  <span className="relative z-10 text-[11px] font-mono text-sky-400">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <span className="text-[11px] font-mono text-zinc-500 hidden sm:inline">
            SHOWING {displayedPhotos.length} OF {filteredPhotos.length} CAPTURES
          </span>
        </div>

        {photos.length === 0 ? (
          <div className="text-center py-16 rounded-2xl bg-zinc-950 border border-zinc-900 max-w-lg mx-auto px-6">
            <FolderOpen className="w-9 h-9 text-sky-400 mx-auto mb-3" />
            <h3 className="text-base font-semibold text-white">No Photos Found Yet</h3>
            <p className="text-zinc-400 text-xs mt-1.5 leading-relaxed">
              Drop your category folders inside <code className="text-sky-400">public\photos\</code> and
              they will automatically appear here.
            </p>
          </div>
        ) : (
          <>
            <MasonryGalleryGrid
              displayedPhotos={displayedPhotos}
              previousVisibleCount={previousVisibleCount}
              onOpen={setLightboxIndex}
            />

            {hasMorePhotos && (
              <div className="mt-8 flex justify-center">
                <button
                  onClick={handleLoadMore}
                  className="px-4 py-2 rounded-lg bg-zinc-950 hover:bg-zinc-900 border border-zinc-800 hover:border-sky-400/50 text-xs font-mono text-zinc-300 hover:text-white active:scale-[0.98] transition-all cursor-pointer"
                >
                  LOAD MORE ({filteredPhotos.length - displayedPhotos.length} REMAINING)
                </button>
              </div>
            )}
          </>
        )}
      </section>

      {/* Sleek AMOLED About & Gear Section */}
      <section id="about" className="relative z-10 w-full px-4 sm:px-6 lg:px-8 py-12">
        <div className="rounded-2xl bg-zinc-950 border border-zinc-900 p-6 md:p-8 grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-3 flex justify-center">
            <img
              src="/AMCAM.png"
              alt="Arnold Mathew"
              loading="lazy"
              decoding="async"
              className="rounded-full border border-zinc-800 w-40 md:w-48 h-40 md:h-48 object-cover bg-black"
            />
          </div>

          <div className="md:col-span-9 space-y-4">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-sky-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>About AMPhotography</span>
            </div>

            <h2 className="text-2xl md:text-3xl font-bold text-white">
              Created & Photographed by Arnold Mathew
            </h2>

            <p className="text-zinc-400 text-sm leading-relaxed max-w-3xl">
              Every photograph on <span className="text-white font-medium">AMPhotography</span> was
              captured and curated by <span className="text-white font-medium">Arnold Mathew</span>.
              Built around the <span className="text-sky-400">Panasonic Lumix FZ82D</span>, this
              collection spans 20mm wide-angle scenes to 1200mm superzoom captures of commercial
              aircraft, wildlife, and the night sky.
            </p>

            <div className="grid grid-cols-3 gap-3 max-w-xl pt-1">
              <div className="p-3 rounded-lg bg-black border border-zinc-900">
                <div className="text-[10px] font-mono text-zinc-500">BODY</div>
                <div className="text-xs font-semibold text-white mt-0.5">Lumix DC-FZ82D</div>
              </div>
              <div className="p-3 rounded-lg bg-black border border-zinc-900">
                <div className="text-[10px] font-mono text-zinc-500">ZOOM RANGE</div>
                <div className="text-xs font-semibold text-white mt-0.5 flex items-center gap-1">
                  <ZoomIn className="w-3.5 h-3.5 text-sky-400" /> 20–1200mm (60x)
                </div>
              </div>
              <div className="p-3 rounded-lg bg-black border border-zinc-900">
                <div className="text-[10px] font-mono text-zinc-500">APERTURE</div>
                <div className="text-xs font-semibold text-white mt-0.5 flex items-center gap-1">
                  <Aperture className="w-3.5 h-3.5 text-sky-400" /> f/2.8 – f/5.9
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compact Ecosystem Links */}
      <section id="network" className="relative z-10 w-full px-4 sm:px-6 lg:px-8 pb-16">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-widest text-sky-400">
              AM Network
            </span>
            <h2 className="text-xl font-bold text-white">More Websites by Arnold Mathew</h2>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {projects.map((site) => {
            const Icon = site.icon;
            return (
              <a
                key={site.name}
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group block p-5 rounded-xl bg-zinc-950 border border-zinc-900 ${site.accent} hover:-translate-y-0.5 transition-all duration-200`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 rounded-lg bg-black border border-zinc-800">
                    <Icon className="w-4 h-4" />
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-base font-semibold text-white">{site.name}</h3>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{site.desc}</p>
                <span className="inline-block mt-3 text-[11px] font-mono text-zinc-500 group-hover:text-zinc-200 transition-colors">
                  {site.url.replace('https://', '')} →
                </span>
              </a>
            );
          })}
        </div>
      </section>

      {/* Minimalist AMOLED Footer */}
      <footer className="relative z-10 border-t border-zinc-900 bg-black py-6 px-4 sm:px-6 lg:px-8">
        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <div className="flex items-center gap-2.5">
            <img
              src="/AMCAM.png"
              alt="AMPhotography Logo"
              loading="lazy"
              decoding="async"
              className="w-5 h-5 rounded-full object-cover"
            />
            <span>
              © {new Date().getFullYear()} <strong className="text-zinc-300">AMPhotography</strong> •
              Created & Photographed by <strong className="text-zinc-300">Arnold Mathew</strong>
            </span>
          </div>
          <div className="flex items-center gap-5 font-mono text-[11px]">
            <a href="https://aeroam.onrender.com" target="_blank" rel="noreferrer" className="hover:text-sky-400 transition-colors">
              AeroAM
            </a>
            <a href="https://amvelo.onrender.com" target="_blank" rel="noreferrer" className="hover:text-emerald-400 transition-colors">
              AMVelo
            </a>
            <a href="https://amweather.onrender.com" target="_blank" rel="noreferrer" className="hover:text-amber-400 transition-colors">
              AMWeather
            </a>
          </div>
        </div>
      </footer>

      {/* Minimalist Floating Back-to-Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            whileTap={{ scale: 0.92 }}
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="fixed bottom-6 right-6 z-40 p-2.5 rounded-lg bg-zinc-950 border border-zinc-800 hover:border-sky-400/60 text-zinc-400 hover:text-white shadow-lg transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* True Black Full-Screen Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && displayedPhotos[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 bg-black/98 flex items-center justify-center p-4 md:p-8"
            onClick={() => setLightboxIndex(null)}
          >
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-5 right-5 p-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white transition-colors z-50 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className="absolute left-4 md:left-6 p-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white transition-colors z-50 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <motion.div
              key={displayedPhotos[lightboxIndex].id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-6xl max-h-[90vh] flex flex-col items-center"
            >
              <img
                src={displayedPhotos[lightboxIndex].src}
                alt={displayedPhotos[lightboxIndex].title}
                decoding="async"
                className="max-h-[78vh] w-auto object-contain rounded-lg border border-zinc-900"
              />
              <div className="mt-3 text-center">
                <h3 className="text-base font-semibold text-white">
                  {displayedPhotos[lightboxIndex].title}
                </h3>
                <p className="text-[11px] font-mono text-sky-400 mt-0.5">
                  {displayedPhotos[lightboxIndex].category} • {displayedPhotos[lightboxIndex].specs}
                </p>
              </div>
            </motion.div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="absolute right-4 md:right-6 p-2.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-white transition-colors z-50 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
