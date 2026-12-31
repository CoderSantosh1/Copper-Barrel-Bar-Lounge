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


import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";

function ContactSection() {
  const { form } = live.contact;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id={live.contact.sectionId}
      className="w-full scroll-mt-[74px] sm:scroll-mt-[84px] xl:scroll-mt-[88px] bg-[var(--hero-bg,#0D1112)] border-t border-[#123A37] overflow-hidden"
    >
      <div className="w-full max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2">
        {/* Boutique image */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative min-w-0 w-full min-h-[220px] sm:min-h-[280px] lg:min-h-0 overflow-hidden bg-[var(--hero-bg,#0D1112)]"
        >
          <img data-editor-media data-editor-media-type="image" data-editor-media-overlay="show"
            src={getImageSrc(live.contact.image)}
            alt={live.contact.imageAlt}
            className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out hover:scale-105"
          />
        </motion.div>

        {/* Contact form */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="min-w-0 bg-[var(--hero-bg,#0D1112)] flex items-center justify-center px-4 sm:px-6 lg:px-10 xl:px-14 py-10 sm:py-14 lg:py-16 xl:py-20"
        >
          <div className="w-full max-w-[500px]">
            <div className="mb-6 sm:mb-8">
              <p className="text-sm uppercase tracking-[0.18em] text-[var(--primary-bg,#F2A65A)] mb-1.5 sm:mb-2 font-medium">
                {live.contact.eyebrow}
              </p>
              <h2
                className={`${COPPER_BARREL_FONTS.classes.heading} text-[1.75rem] sm:text-[2.25rem] lg:text-[2.65rem] xl:text-[2.75rem] font-normal uppercase tracking-[0.08em] text-[#FFFFFF] leading-none`}
              >
                {live.contact.title}
              </h2>
              <span
                className="block mt-3 sm:mt-4 w-14 h-[1.5px] bg-[var(--primary-bg,#D9803F)]"
                aria-hidden="true"
              />
            </div>

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="submitted"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="py-5 sm:py-8 border-y border-[var(--primary-bg,#D9803F)]/35"
                >
                  <div className="flex items-center gap-3 text-[var(--primary-bg,#F2A65A)] mb-2.5">
                    <Check className="w-5 h-5" />
                    <span className="text-sm uppercase tracking-[0.16em] font-medium">
                      {form.successBadge}
                    </span>
                  </div>
                  <p
                    className={`${COPPER_BARREL_FONTS.classes.heading} text-2xl text-[#FFFFFF]`}
                  >
                    {form.successGreetingPrefix} {name}.
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#CFC8BE]">
                    {form.successTextBefore}{" "}
                    <span className="text-[var(--primary-bg,#F2A65A)] font-medium">{email}</span>{" "}
                    {form.successTextAfter}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setMessage("");
                    }}
                    className="mt-5 sm:mt-7 inline-flex items-center gap-2.5 bg-[var(--primary-bg,#D9803F)] hover:bg-[var(--primary-bg,#F2A65A)] text-[var(--hero-bg,#0D1112)] px-6 py-2.5 sm:px-7 sm:py-3 text-sm font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
                  >
                    <span>{form.resetLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  onSubmit={handleSubmit}
                  className="space-y-5 sm:space-y-6"
                >
                  <div>
                    <label htmlFor="contact-name" className="sr-only">
                      {form.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={form.namePlaceholder}
                      className="w-full bg-transparent border-b border-[#123A37] focus:border-[var(--primary-bg,#D9803F)] pb-2.5 sm:pb-3 text-sm text-[#FFFFFF] placeholder:text-[#96897C] outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="sr-only">
                      {form.emailLabel}
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={form.emailPlaceholder}
                      className="w-full bg-transparent border-b border-[#123A37] focus:border-[var(--primary-bg,#D9803F)] pb-2.5 sm:pb-3 text-sm text-[#FFFFFF] placeholder:text-[#96897C] outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="sr-only">
                      {form.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={form.messagePlaceholder}
                      className="w-full bg-transparent border-b border-[#123A37] focus:border-[var(--primary-bg,#D9803F)] pb-2.5 sm:pb-3 text-sm text-[#FFFFFF] placeholder:text-[#96897C] outline-none transition-colors resize-y"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2.5 bg-[var(--primary-bg,#D9803F)] hover:bg-[var(--primary-bg,#F2A65A)] text-[var(--hero-bg,#0D1112)] px-7 py-3 text-sm font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
                    >
                      <span>{form.submitLabel}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

const DEFAULTS = {
  "sectionId": "contact",
  "eyebrow": "RESERVATIONS",
  "title": "CONTACT",
  "image": "assets/images/contact-lounge.webp",
  "imageAlt": "Copper Barrel Bar & Lounge seating area",
  "form": {
    "nameLabel": "Name",
    "namePlaceholder": "Name",
    "emailLabel": "Email",
    "emailPlaceholder": "Email",
    "messageLabel": "Message",
    "messagePlaceholder": "Date, time and number of guests",
    "submitLabel": "SEND",
    "successBadge": "Message Received",
    "successGreetingPrefix": "Thank you,",
    "successTextBefore": "Our Copper Barrel team will respond to",
    "successTextAfter": "shortly.",
    "resetLabel": "Send Another"
  }
};
export default function CopperBarrelContact1({ data: incomingData, content }: { data?: any; content?: any }) {
  const data = boot(incomingData ?? content, DEFAULTS);
  live.contact = data; if (!live.contact) live.contact = { sectionId: "contact" }; const view = <ContactSection />;
  return <MotionProvider>{view}</MotionProvider>;
}
(CopperBarrelContact1 as any).editorFields = ["sectionId","eyebrow","title","image","imageAlt","form"];
(CopperBarrelContact1 as any).defaults = DEFAULTS;
