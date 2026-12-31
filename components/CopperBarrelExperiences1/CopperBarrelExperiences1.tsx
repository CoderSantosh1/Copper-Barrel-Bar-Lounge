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


import React, { useState } from "react";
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

function ExperiencesSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleContactRedirect = (
    e: React.MouseEvent<HTMLAnchorElement>,
    idx: number
  ) => {
    e.preventDefault();
    setActiveIndex(idx);
    document
      .getElementById(live.contact.sectionId)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `#${live.contact.sectionId}`);
  };

  return (
    <section
      id={live.services.sectionId}
      className="relative w-full scroll-mt-[74px] sm:scroll-mt-[84px] xl:scroll-mt-[88px] bg-[#123A37] overflow-hidden"
    >
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-[1600px] mx-auto px-4 xl:px-6 pt-8 sm:pt-10 pb-2 sm:pb-3"
      >
        <div className="flex flex-col items-center text-center">
          <p className="mb-2 text-sm uppercase tracking-[0.18em] text-[var(--primary-bg,#F2A65A)] font-medium">
            {live.services.eyebrow}
          </p>
          <h2
            className={`${COPPER_BARREL_FONTS.classes.heading} text-[1.75rem] sm:text-[2.25rem] lg:text-[2.65rem] xl:text-[2.75rem] font-normal uppercase tracking-[0.12em] text-[#FFFFFF] leading-tight`}
          >
            {live.services.title}
          </h2>
          <div
            className="mt-2.5 flex flex-col items-center gap-1"
            aria-hidden="true"
          >
            <span className="w-16 h-[1.5px] bg-[var(--primary-bg,#F2A65A)]" />
            <span className="w-8 h-px bg-[var(--hero-bg,#0D1112)]/45" />
          </div>
        </div>
      </motion.div>

      {/* Collection cards */}
      <div className="w-full max-w-[1600px] mx-auto px-4 xl:px-6 py-4 sm:py-6 pb-8 sm:pb-14 lg:pb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 items-start gap-5 lg:gap-6">
          {live.services.items.map((col, idx) => {
            const isActive = idx === activeIndex;
            const isCenterCard = idx === 1;

            return (
              <motion.article
                key={col.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`group relative min-w-0 aspect-[4/3.8] sm:aspect-[4/4.2] lg:aspect-[4/4.4] overflow-hidden bg-[var(--hero-bg,#0D1112)] border transition-all duration-500 cursor-pointer ${
                  isCenterCard ? "md:mt-8 lg:mt-10" : ""
                } ${
                  isActive
                    ? "border-[var(--primary-bg,#F2A65A)] shadow-[0_24px_55px_rgba(13,17,18,0.55)]"
                    : "border-[var(--primary-bg,#D9803F)]/40 hover:border-[var(--primary-bg,#F2A65A)] shadow-[0_14px_34px_rgba(13,17,18,0.4)]"
                }`}
              >
                <a
                  href={`#${live.contact.sectionId}`}
                  onClick={(e) => handleContactRedirect(e, idx)}
                  aria-label={`Contact us about ${col.title}`}
                  className="absolute inset-0 block"
                >
                  <img data-editor-media data-editor-media-type="image" data-editor-media-overlay="show"
                    src={getImageSrc(col.image)}
                    alt={col.alt}
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                  />

                  <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[var(--hero-bg,#0D1112)]/95 via-[var(--hero-bg,#0D1112)]/45 to-transparent pointer-events-none" />

                  {isActive && (
                    <motion.div
                      layoutId="collection-active-top-bar"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-x-0 top-0 h-[2px] bg-[var(--primary-bg,#F2A65A)] z-20 pointer-events-none"
                      aria-hidden="true"
                    />
                  )}

                  <div className="absolute bottom-6 left-6 sm:bottom-7 sm:left-7 z-10 pointer-events-none">
                    <h3
                      className={`${COPPER_BARREL_FONTS.classes.heading} text-xl sm:text-[1.45rem] xl:text-[1.65rem] font-normal uppercase tracking-[0.06em] text-[#FFFFFF] group-hover:text-[var(--primary-bg,#F2A65A)] transition-colors`}
                    >
                      {col.title}
                    </h3>
                    {isActive && (
                      <motion.div
                        layoutId="collection-active-underline"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="mt-2 h-[1.5px] w-14 bg-[var(--primary-bg,#F2A65A)]"
                      />
                    )}
                  </div>
                </a>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const DEFAULTS = {
  "sectionId": "experiences",
  "eyebrow": "WHAT WE HOST",
  "title": "EXPERIENCES",
  "items": [
    {
      "id": "tasting",
      "title": "TASTING FLIGHTS",
      "image": "assets/images/service-tasting.webp",
      "alt": "Guided tasting flight served at the bar"
    },
    {
      "id": "private-party",
      "title": "PRIVATE PARTIES",
      "image": "assets/images/service-private-party.webp",
      "alt": "Friends raising a toast at a private party"
    },
    {
      "id": "live-music",
      "title": "LIVE MUSIC",
      "image": "assets/images/service-live-music.webp",
      "alt": "Live band playing for an evening crowd"
    }
  ]
};
export default function CopperBarrelExperiences1({ data: incomingData, content }: { data?: any; content?: any }) {
  const data = boot(incomingData ?? content, DEFAULTS);
  live.services = data; if (!live.contact) live.contact = { sectionId: "contact" }; const view = <ExperiencesSection />;
  return <MotionProvider>{view}</MotionProvider>;
}
(CopperBarrelExperiences1 as any).editorFields = ["sectionId","eyebrow","title","items"];
(CopperBarrelExperiences1 as any).defaults = DEFAULTS;
