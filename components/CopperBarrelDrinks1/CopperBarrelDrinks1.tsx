'use client';
const live: any = {};
const COPPER_BARREL_FONTS = {"stylesheet":"https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,400&family=Newsreader:ital,opsz,wght@0,6..72,300..700;1,6..72,400&display=swap","classes":{"heading":"font-['Fraunces',Georgia,serif]","accent":"font-['Newsreader',Georgia,serif]","body":"font-['DM Sans',system-ui,sans-serif]"}};
const PAGE_SECTION_ORDER = ["home","about","signature-drinks","why-us","experiences","happy-hour","events","contact"];
type SocialIconKey = "instagram" | "facebook" | "youtube" | "twitter";
type AboutStatItem = { id?: string; target: number; suffix?: string; line1: string; line2: string };
function getImageSrc(key: any) {
  if (typeof key !== "string" || !key) return "";
  if (/^(https?:|blob:|data:)/i.test(key) || key.startsWith("assets/")) return key;
  if (key.startsWith("/images/") || key.startsWith("/videos/")) return "assets" + key;
  return (live.images && live.images[key]) || (live.videos && live.videos[key]) || key;
}
const DEFAULT_HERO_VIDEO = "assets/videos/hero-bar.mp4";
function getVideoSrc(key: any) {
  if (typeof key !== "string" || !key.trim()) return mapThemeUploadAssetsInData(normalizePackMedia(DEFAULT_HERO_VIDEO));
  return getImageSrc(key.trim()) || DEFAULT_HERO_VIDEO;
}
function ensureCopperBarrelTheme() {
  if (typeof document === "undefined") return;
  if (!document.getElementById("copper-barrel-fonts")) {
    const link = document.createElement("link");
    link.id = "copper-barrel-fonts";
    link.rel = "stylesheet";
    link.href = COPPER_BARREL_FONTS.stylesheet;
    document.head.appendChild(link);
  }
  if (document.getElementById("copper-barrel-theme")) return;
  const style = document.createElement("style");
  style.id = "copper-barrel-theme";
  style.textContent = "[data-site-theme-root]{font-family:var(--font-body,DM Sans,system-ui,sans-serif);color:var(--foreground,#F5EEE6);background:var(--hero-bg,#0D1112)}[data-site-theme-root] h1,[data-site-theme-root] h2,[data-site-theme-root] h3,[data-site-theme-root] h4,[data-site-theme-root] h5,[data-site-theme-root] h6{font-family:var(--font-heading,'Fraunces',Georgia,serif)}";
  document.head.appendChild(style);
}
import { mapThemeUploadAssetsInData } from "../../../lib/barThemeAssets";
function normalizePackMedia(value: any): any {
  if (typeof value === "string") {
    const t = value.trim();
    if (/^assets\//i.test(t) && /\.(webp|png|jpe?g|gif|svg|avif|mp4|webm)(\?|$)/i.test(t)) return t.replace(/^assets\//i, "");
    return value;
  }
  if (Array.isArray(value)) return value.map(normalizePackMedia);
  if (value && typeof value === "object") {
    const out: any = {};
    for (const [k, v] of Object.entries(value)) out[k] = normalizePackMedia(v);
    return out;
  }
  return value;
}
function mergePackContent(incoming: any, defaults: any) {
  const base = { ...defaults };
  const srcIn = incoming && typeof incoming === "object" ? incoming : {};
  for (const [k, v] of Object.entries(srcIn)) {
    if (v == null || v === "") continue;
    if (Array.isArray(v) && v.length === 0) continue;
    if (v && typeof v === "object" && !Array.isArray(v) && base[k] && typeof base[k] === "object" && !Array.isArray(base[k])) {
      base[k] = { ...base[k], ...v };
    } else {
      base[k] = v;
    }
  }
  return mapThemeUploadAssetsInData(normalizePackMedia(base));
}
function boot(content: any, defaults: any) {
  ensureCopperBarrelTheme();
  live.images = mapThemeUploadAssetsInData(normalizePackMedia({"logo": "assets/images/copper-barrel-logo.webp", "heroPoster": "assets/images/about-counter.webp"}));
  live.videos = {"heroBar": DEFAULT_HERO_VIDEO};
  return mergePackContent(content, defaults);
}


import React, { useState, useEffect, useCallback, useRef } from "react";
import { LayoutGroup, MotionConfig } from "framer-motion";

interface MotionProviderProps {
  children: React.ReactNode;
}

function MotionProvider({ children }: MotionProviderProps) {
  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup>{children}</LayoutGroup>
    </MotionConfig>
  );
}


import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

function DrinksSection() {
  const [perView, setPerView] = useState(4);
  const [paused, setPaused] = useState(false);
  const [revealedKey, setRevealedKey] = useState<string | null>(null);
  const lastPointerTypeRef = useRef<string>("mouse");

  const handleCardClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    cardKey: string
  ) => {
    e.preventDefault();
    const canHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    if (!canHover || lastPointerTypeRef.current !== "mouse") {
      setRevealedKey((prev) => (prev === cardKey ? null : cardKey));
      return;
    }

    document
      .getElementById(live.contact.sectionId)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `#${live.contact.sectionId}`);
  };

  const items = live.drinks.items;

  const total = items.length;
  const canSlide = total > perView;

  const [slideIndex, setSlideIndex] = useState(() => (canSlide ? total : 0));
  const [instantReset, setInstantReset] = useState(false);

  // Sync visible cards with viewport width
  useEffect(() => {
    const updatePerView = () => {
      if (window.innerWidth >= 1024) setPerView(4);
      else if (window.innerWidth >= 640) setPerView(2);
      else setPerView(1);
    };
    updatePerView();
    window.addEventListener("resize", updatePerView);
    return () => window.removeEventListener("resize", updatePerView);
  }, []);

  useEffect(() => {
    setInstantReset(true);
    setSlideIndex(canSlide ? total : 0);
  }, [canSlide, total]);

  useEffect(() => {
    if (!instantReset) return;
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => setInstantReset(false));
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [instantReset]);

  const handleNext = useCallback(() => {
    if (!canSlide) return;
    setRevealedKey(null);
    setInstantReset(false);
    setSlideIndex((prev) => {
      const maxSafe = total * 3 - perView;
      return prev < maxSafe ? prev + 1 : prev;
    });
  }, [canSlide, total, perView]);

  const handlePrev = useCallback(() => {
    if (!canSlide) return;
    setRevealedKey(null);
    setInstantReset(false);
    setSlideIndex((prev) => (prev > 0 ? prev - 1 : prev));
  }, [canSlide]);

  // Auto-advance carousel when idle
  useEffect(() => {
    if (paused || revealedKey !== null || !canSlide) return;
    const timer = setInterval(handleNext, live.drinks.autoPlayMs);
    return () => clearInterval(timer);
  }, [paused, revealedKey, canSlide, handleNext]);

  const trackItems = canSlide ? [...items, ...items, ...items] : items;
  const stepPercent = 100 / perView;

  return (
    <section
      id={live.drinks.sectionId}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative w-full scroll-mt-[74px] sm:scroll-mt-[84px] xl:scroll-mt-[88px] bg-[#123A37] border-t border-[var(--primary-bg,#D9803F)]/40 overflow-hidden"
    >
      <div className="w-full max-w-[1600px] mx-auto px-4 xl:px-6 pt-8 sm:pt-10 lg:pt-12 pb-10 sm:pb-12 lg:pb-14">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col items-center text-center mb-7 sm:mb-9"
        >
          <p className="mb-2 text-sm uppercase tracking-[0.18em] text-[var(--primary-bg,#F2A65A)] font-medium">
            {live.drinks.eyebrow}
          </p>
          <h2
            className={`${COPPER_BARREL_FONTS.classes.heading} text-[1.75rem] sm:text-[2.25rem] lg:text-[2.65rem] xl:text-[2.75rem] font-normal uppercase tracking-[0.1em] text-[#FFFFFF] leading-tight`}
          >
            {live.drinks.title}
          </h2>

          <div
            className="mt-3 flex flex-col items-center gap-1.5"
            aria-hidden="true"
          >
            <span className="w-20 h-[1.5px] bg-[var(--primary-bg,#F2A65A)]" />
            <span className="w-10 h-px bg-[var(--hero-bg,#0D1112)]/45" />
          </div>

          {canSlide && (
            <div className="mt-6 sm:mt-0 sm:absolute sm:right-0 sm:bottom-0 flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label={live.drinks.controls.prevAriaLabel}
                className="w-9 h-9 flex items-center justify-center border border-[var(--primary-bg,#D9803F)]/65 bg-[var(--hero-bg,#0D1112)] text-[var(--primary-bg,#F2A65A)] hover:bg-[var(--primary-bg,#D9803F)] hover:border-[var(--primary-bg,#D9803F)] hover:text-[var(--hero-bg,#0D1112)] transition-all duration-300 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={live.drinks.controls.nextAriaLabel}
                className="w-9 h-9 flex items-center justify-center border border-[var(--primary-bg,#D9803F)]/65 bg-[var(--hero-bg,#0D1112)] text-[var(--primary-bg,#F2A65A)] hover:bg-[var(--primary-bg,#D9803F)] hover:border-[var(--primary-bg,#D9803F)] hover:text-[var(--hero-bg,#0D1112)] transition-all duration-300 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </motion.div>

        {/* Infinite carousel track */}
        <div className="w-full overflow-hidden">
          <div className="-mx-2.5 lg:-mx-3">
            <motion.div
              className="flex"
              initial={false}
              animate={{ x: `-${slideIndex * stepPercent}%` }}
              transition={
                instantReset
                  ? { duration: 0 }
                  : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
              }
              onAnimationComplete={() => {
                if (!canSlide) return;
                if (slideIndex >= total * 2) {
                  setInstantReset(true);
                  setSlideIndex((prev) => prev - total);
                } else if (slideIndex < total) {
                  setInstantReset(true);
                  setSlideIndex((prev) => prev + total);
                }
              }}
            >
              {trackItems.map((piece, idx) => {
                const cardKey = `${piece.id}-${idx}`;
                const isRevealed = revealedKey === cardKey;
                return (
                  <div
                    key={cardKey}
                    className="shrink-0 w-full sm:w-1/2 lg:w-1/4 px-2.5 lg:px-3 min-w-0"
                  >
                    <article
                      onPointerEnter={(e) => {
                        if (e.pointerType === "mouse") {
                          setRevealedKey(cardKey);
                        }
                      }}
                      onPointerLeave={(e) => {
                        if (e.pointerType === "mouse") {
                          setRevealedKey((prev) =>
                            prev === cardKey ? null : prev
                          );
                        }
                      }}
                      onPointerDown={(e) => {
                        lastPointerTypeRef.current = e.pointerType;
                      }}
                      className="select-none"
                    >
                      <a
                        href={`#${live.contact.sectionId}`}
                        onClick={(e) => handleCardClick(e, cardKey)}
                        aria-label={`Contact us about ${piece.name}`}
                        className="w-full flex flex-col items-center cursor-pointer"
                      >
                        <div
                          className={`relative w-full aspect-[4/4.1] sm:aspect-[4/4.3] lg:aspect-[4/4.5] overflow-hidden bg-[var(--hero-bg,#0D1112)] border shadow-[0_18px_42px_rgba(13,17,18,0.45)] transition-all duration-500 ${
                            isRevealed
                              ? "border-[var(--primary-bg,#F2A65A)]"
                              : "border-[var(--primary-bg,#D9803F)]/40 hover:border-[var(--primary-bg,#F2A65A)]/80"
                          }`}
                        >
                          <img data-editor-media data-editor-media-type="image" data-editor-media-overlay="show"
                            src={getImageSrc(piece.image)}
                            alt={`${piece.name} — ${piece.subtitle}`}
                            className={`w-full h-full object-cover object-center transition-transform duration-700 ease-out ${
                              isRevealed
                                ? "-translate-x-8 scale-105"
                                : "translate-x-0 scale-100"
                            }`}
                          />
                          <img data-editor-media data-editor-media-type="image" data-editor-media-overlay="show"
                            src={getImageSrc(piece.hoverImage)}
                            alt={`${piece.name} ${live.drinks.hoverAltSuffix}`}
                            className={`absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                              isRevealed ? "translate-x-0" : "translate-x-full"
                            }`}
                          />
                        </div>

                        <div className="mt-3 sm:mt-4 w-full text-center px-1">
                          <h3
                            className={`${COPPER_BARREL_FONTS.classes.accent} text-[20px] sm:text-[22px] font-medium tracking-[0.02em] transition-colors line-clamp-1 ${
                              isRevealed ? "text-[var(--primary-bg,#F2A65A)]" : "text-[#FFFFFF]"
                            }`}
                          >
                            {piece.name}
                          </h3>
                          <p className="mt-0.5 text-sm uppercase tracking-[0.08em] text-[var(--primary-bg,#F2A65A)]/90 font-normal line-clamp-1">
                            {piece.style}
                          </p>
                        </div>
                      </a>
                    </article>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

const DEFAULTS = {
  "sectionId": "signature-drinks",
  "eyebrow": "FROM THE COUNTER",
  "title": "SIGNATURE DRINKS",
  "autoPlayMs": 2800,
  "controls": {
    "prevAriaLabel": "Previous drink",
    "nextAriaLabel": "Next drink"
  },
  "hoverAltSuffix": "at the bar",
  "items": [
    {
      "id": "barrel-old-fashioned",
      "name": "Barrel Old Fashioned",
      "subtitle": "Bourbon, demerara, aromatic bitters",
      "style": "Stirred Classic",
      "image": "assets/images/drink-old-fashioned.webp",
      "hoverImage": "assets/images/drink-old-fashioned-hover.webp"
    },
    {
      "id": "copper-negroni",
      "name": "Copper Negroni",
      "subtitle": "Gin, sweet vermouth, bitter orange aperitif",
      "style": "Aperitivo",
      "image": "assets/images/drink-negroni.webp",
      "hoverImage": "assets/images/drink-negroni-hover.webp"
    },
    {
      "id": "midnight-espresso-martini",
      "name": "Midnight Espresso Martini",
      "subtitle": "Vodka, cold brew, coffee liqueur",
      "style": "After Dinner",
      "image": "assets/images/drink-espresso-martini.webp",
      "hoverImage": "assets/images/drink-espresso-martini-hover.webp"
    },
    {
      "id": "garden-mojito",
      "name": "Garden Mojito",
      "subtitle": "White rum, fresh mint, lime, soda",
      "style": "Highball",
      "image": "assets/images/drink-mojito.webp",
      "hoverImage": "assets/images/drink-mojito-hover.webp"
    },
    {
      "id": "smoked-margarita",
      "name": "Smoked Margarita",
      "subtitle": "Tequila, lime, orange liqueur, salt rim",
      "style": "Sour",
      "image": "assets/images/drink-margarita.webp",
      "hoverImage": "assets/images/drink-margarita-hover.webp"
    },
    {
      "id": "house-gin-tonic",
      "name": "House Gin & Tonic",
      "subtitle": "Dry gin, tonic, seasonal botanicals",
      "style": "Long Drink",
      "image": "assets/images/drink-gin-tonic.webp",
      "hoverImage": "assets/images/drink-gin-tonic-hover.webp"
    },
    {
      "id": "taproom-craft-ale",
      "name": "Taproom Craft Ale",
      "subtitle": "Rotating local brews poured fresh",
      "style": "On Tap",
      "image": "assets/images/drink-craft-beer.webp",
      "hoverImage": "assets/images/drink-craft-beer-hover.webp"
    }
  ]
};
export default function CopperBarrelDrinks1({ data: incomingData, content }: { data?: any; content?: any }) {
  const data = boot(incomingData ?? content, DEFAULTS);
  live.drinks = data; if (!live.contact) live.contact = { sectionId: "contact" }; const view = <DrinksSection />;
  return <MotionProvider>{view}</MotionProvider>;
}
(CopperBarrelDrinks1 as any).editorFields = ["sectionId","eyebrow","title","autoPlayMs","controls","hoverAltSuffix","items"];
(CopperBarrelDrinks1 as any).defaults = DEFAULTS;
