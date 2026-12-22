import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, MotionConfig, useMotionValue, useSpring, useInView } from "framer-motion";
import { Menu, X, MessageCircle, Send, Zap, Palette, Megaphone, Package, Monitor } from "lucide-react";

// Kendi numaranı yaz: ülke kodu ile, boşluksuz ve + olmadan
const WHATSAPP = "905539638914";
const wa = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
const img = (name) => `/Karakterler/${name}.png`;

const SERVICE_STYLE = [
  { icon: Megaphone, cls: "bg-[#9d1915] text-white" },
  { icon: Monitor, cls: "bg-[#ef82a1] text-[#1a1a1a]" },
  { icon: Palette, cls: "bg-white text-[#9d1915]" },
  { icon: Package, cls: "bg-[#1a1a1a] text-[#fdeff2]" },
];
const TOOLS = ["Illustrator", "Photoshop", "InDesign", "Canva", "Figma"];

// Örnek projeler: gerçek işlerinle değiştir
const PROJECTS = [
  { title: "Nar Kafe", cat: "brand", colors: ["#9d1915", "#ef82a1", "#fdeff2", "#1a1a1a"],
    tr: { text: "Mahalle kafesi için sıcak bir logo, menü ve bardak tasarımı.", work: "Logo, menü, kurumsal set" },
    en: { text: "A warm logo, menu and cup design for a neighborhood café.", work: "Logo, menu, corporate set" } },
  { title: "Limonata Kulübü", cat: "pack", colors: ["#f4c430", "#2f6b3f", "#fff8dc", "#e4572e"],
    tr: { text: "Raflarda uzaktan seçilen, neşeli bir şişe etiketi serisi.", work: "Etiket, kutu, illüstrasyon" },
    en: { text: "A cheerful bottle label series that stands out from across the shelf.", work: "Label, box, illustration" } },
  { title: "Pilates Evi", cat: "social", colors: ["#5b4b8a", "#c9b6e4", "#f7f3ff", "#ff8a65"],
    tr: { text: "Düzenli ve tanınır bir Instagram görünümü için şablon sistemi.", work: "Post ve story şablonları" },
    en: { text: "A template system for a consistent, recognizable Instagram look.", work: "Post and story templates" } },
  { title: "Mavi Atölye", cat: "brand", colors: ["#1746a2", "#5f9df7", "#fff7e9", "#ff731d"],
    tr: { text: "Seramik atölyesi için el izini hissettiren bir kimlik.", work: "Logo, damga, kartvizit" },
    en: { text: "An identity that carries the feel of handmade work for a ceramics studio.", work: "Logo, stamp, business card" } },
  { title: "Çıtır Granola", cat: "pack", colors: ["#7a4419", "#e8a87c", "#fdf0d5", "#386641"],
    tr: { text: "İçindekileri öne çıkaran, iştah açan bir paket tasarımı.", work: "Doypack, etiket" },
    en: { text: "An appetizing package design that highlights the ingredients.", work: "Stand-up pouch, label" } },
  { title: "Festival Günleri", titleColor: "#ffffff", cat: "social", colors: ["#d7263d", "#1b998b", "#f46036", "#2e294e"],
    tr: { text: "Etkinlik duyuruları için hareketli ve renkli bir kampanya dili.", work: "Afiş, reels kapağı" },
    en: { text: "A lively, colorful campaign language for event announcements.", work: "Poster, reels cover" } },
];

// Tüm arayüz metinleri burada: TR ve EN
const T = {
  tr: {
    nav: [["İşlerim", "isler"], ["Hizmetler", "hizmetler"], ["Hakkımda", "hakkimda"]],
    cta: "Birlikte Çalışalım",
    langLabel: "Dili değiştir: İngilizce",
    menu: "Menü",
    hi: "Merhaba, ben Beyza!",
    heroTitle: "Sosyal Medyadan Web’e: Markanı Tasarımla Büyütüyorum",
    heroText: "BeSa Creative’in kurucusu olarak; sosyal medya tasarımlarından web sitelerine, marka kimliğinden pazaryeri vitrinlerine kadar markanın tüm yaratıcı dünyasını inşa ediyorum.",
    heroBtn1: "İşlerime Bak",
    heroBtn2: "Projeni Anlat",
    heroAlt: "Beyza illüstrasyonu",
    marquee: "SOSYAL MEDYA TASARIMI ★ WEB SİTESİ TASARIMI ★ MARKA KİMLİĞİ ★ META & İÇERİK YÖNETİMİ ★ TRENDYOL AFİŞLERİ ★ AMBALAJ & ETİKET ★ KURUMSAL KİMLİK ★",
    worksTitle: "İşlerim",
    filters: { all: "Tümü", brand: "Marka Kimliği", social: "Sosyal Medya", pack: "Ambalaj" },
    scope: "Kapsam",
    close: "Kapat",
    servicesTitle: "Hizmetler ve araçlarım",
    services: [
      { title: "Sosyal Medya Tasarımı", text: "Akışta durduran post/reels tasarımları, içerik planlaması ve Meta yönetimi." },
      { title: "Web Sitesi Tasarımı", text: "Markana özel, modern, mobil uyumlu ve yüksek enerjili web siteleri." },
      { title: "Marka & Kurumsal Kimlik", text: "Logo, kartvizit, menü ve markanın karakterini yansıtan bütünlüklü kimlik." },
      { title: "Ambalaj & Reklam Afişleri", text: "Rafta öne çıkaran etiket/ambalajlar ve Trendyol vitrin/kampanya afişleri." },
    ],
    aboutTitle: "Hakkımda",
    avatarAlt: "Beyza'nın portresi",
    about: "Merhaba, ben Beyza! BeSa Creative’in kurucusu olarak markaların görsel dünyasını ve dijital stratejisini kurguluyorum. Sosyal medya tasarımlarından web sitelerine, kurumsal kimlikten içerik üretimine kadar markana enerji katan işler üretiyorum.",
    aboutHand: "Birlikte kahve içelim, markanı konuşalım.",
    coffeeAlt: "Kahve içen Beyza",
    energy: "Enerji Gönder",
    contactTitle: "Birlikte çalışalım",
    question: "Neyle ilgileniyorsun? (Birden fazla seçebilirsin)",
    tags: ["Sosyal Medya", "Web Sitesi", "Marka & Ambalaj", "Diğer"],
    name: "Adın",
    message: "Projenden bahset",
    send: "WhatsApp ile Gönder",
    quickBtn: "WhatsApp'tan Hızlıca Yaz",
    waveAlt: "El sallayan Beyza",
    waMsg: (name, tags, msg) => `Merhaba, ben ${name}. İlgilendiğim: ${tags || "henüz karar vermedim"}. ${msg}`,
    waQuick: (tags) => `Merhaba Beyza! Bir projem var.${tags ? ` İlgilendiğim: ${tags}.` : ""}`,
    stayColorful: "Renkli kal!",
    peekAlt: "Köşeden bakan Beyza",
  },
  en: {
    nav: [["Works", "isler"], ["Services", "hizmetler"], ["About", "hakkimda"]],
    cta: "Contact",
    langLabel: "Switch language: Turkish",
    menu: "Menu",
    hi: "Hi, I’m Beyza!",
    heroTitle: "From Social Media to Web: Growing Your Brand Through Design",
    heroText: "As the founder of BeSa Creative, I build your brand's entire creative world—from social media designs and websites to brand identity and marketplace visuals.",
    heroBtn1: "View My Work",
    heroBtn2: "Tell Me About Your Project",
    heroAlt: "Illustration of Beyza",
    marquee: "SOCIAL MEDIA DESIGN ★ WEB DESIGN ★ BRAND IDENTITY ★ META & CONTENT MANAGEMENT ★ MARKETPLACE BANNERS ★ PACKAGING & LABELS ★ CORPORATE IDENTITY ★",
    worksTitle: "Works",
    filters: { all: "All", brand: "Brand Identity", social: "Social Media", pack: "Packaging" },
    scope: "Scope",
    close: "Close",
    servicesTitle: "Services & tools",
    services: [
      { title: "Social Media Design", text: "Scroll-stopping post/reels designs, content planning, and Meta management." },
      { title: "Web Design", text: "Custom, modern, mobile-friendly, and high-energy websites for your brand." },
      { title: "Brand & Corporate Identity", text: "Logos, business cards, menus, and cohesive identities reflecting your brand's character." },
      { title: "Packaging & Ad Banners", text: "Shelf-standing labels/packaging and high-converting marketplace campaign banners." },
    ],
    aboutTitle: "About",
    avatarAlt: "Portrait of Beyza",
    about: "Hi, I'm Beyza! As the founder of BeSa Creative, I craft both the visual world and digital strategy of brands. From my biggest passion, social media design, to websites, corporate identity, and content creation, I deliver work that brings energy to your brand.",
    aboutHand: "Let’s have a coffee and talk about your brand.",
    coffeeAlt: "Beyza holding a coffee",
    energy: "Send Energy",
    contactTitle: "Let’s work together",
    question: "What are you interested in? (You can pick more than one)",
    tags: ["Social Media", "Website", "Brand & Packaging", "Other"],
    name: "Your name",
    message: "Tell me about your project",
    send: "Send via WhatsApp",
    quickBtn: "Quick Message on WhatsApp",
    waveAlt: "Beyza waving",
    waMsg: (name, tags, msg) => `Hi, I'm ${name}. I'm interested in: ${tags || "not decided yet"}. ${msg}`,
    waQuick: (tags) => `Hi Beyza! I have a project.${tags ? ` I'm interested in: ${tags}.` : ""}`,
    stayColorful: "Stay colorful!",
    peekAlt: "Beyza peeking from the corner",
  },
};
const LangCtx = createContext({ lang: "tr", t: T.tr, setLang: () => {} });
const useLang = () => useContext(LangCtx);

const btn = "inline-flex items-center gap-2 rounded-full px-6 py-3 font-extrabold border-2 transition hover:-translate-y-1 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#1a1a1a]";
const h2 = "text-4xl md:text-6xl font-extrabold text-[#9d1915] tracking-tight";
const hand = { fontFamily: "Caveat, cursive" };

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Caveat:wght@700&family=Montserrat:wght@500;700;800&display=swap');
html { scroll-behavior: smooth; }
section { scroll-margin-top: 108px; }
@keyframes kay { to { transform: translateX(-50%); } }
.serit { animation: kay 60s linear infinite; width: max-content; }
@media (prefers-reduced-motion: reduce) { .serit { animation: none; } html { scroll-behavior: auto; } }
`;

function Cursor({ waving }) {
  const x = useMotionValue(-200), y = useMotionValue(-200);
  const sx = useSpring(x, { stiffness: 150, damping: 18 });
  const sy = useSpring(y, { stiffness: 150, damping: 18 });
  const [hover, setHover] = useState(false);
  const [down, setDown] = useState(false);
  const [fine] = useState(() => typeof window.matchMedia === "function" && window.matchMedia("(hover: hover) and (pointer: fine)").matches);

  useEffect(() => {
    if (!fine) return;
    const events = {
      mousemove: (e) => { x.set(e.clientX + 16); y.set(e.clientY + 16); },
      mouseover: (e) => setHover(!!e.target.closest("a, button, [data-cursor]")),
      mousedown: () => setDown(true),
      mouseup: () => setTimeout(() => setDown(false), 250),
    };
    Object.entries(events).forEach(([k, f]) => window.addEventListener(k, f));
    return () => Object.entries(events).forEach(([k, f]) => window.removeEventListener(k, f));
  }, [fine, x, y]);

  if (!fine) return null;
  const mood = down ? "beyza-sasirma" : hover ? "beyza-goz-kirpma" : waving ? "beyza-el-sallama" : "beyza-normal";
  return (
    <motion.div aria-hidden style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-[100] h-20 w-20">
      {["beyza-normal", "beyza-goz-kirpma", "beyza-sasirma", "beyza-el-sallama"].map((m) => (
        <img key={m} src={img(m)} alt="" className={`absolute inset-0 h-full w-full object-contain ${m === mood ? "opacity-100" : "opacity-0"}`} />
      ))}
    </motion.div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const { t, lang, setLang } = useLang();
  const pill = (on) => `rounded-full px-2 py-0.5 ${on ? "bg-[#9d1915] text-white" : "text-[#9d1915]"}`;
  return (
    <header className="sticky top-0 z-40 bg-[#fdeff2]/90 backdrop-blur border-b-2 border-[#9d1915]">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a href="#top"><img src={img("besa-logo")} alt="BeSa Creative" className="h-20 w-auto" /></a>
        <div className="flex items-center gap-4">
          <div className={`${open ? "flex" : "hidden"} md:flex absolute md:static left-0 top-full w-full md:w-auto flex-col md:flex-row items-center gap-6 bg-[#fdeff2] md:bg-transparent p-5 md:p-0 font-bold`}>
            {t.nav.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="hover:text-[#9d1915]">{label}</a>
            ))}
            <a href="#iletisim" onClick={() => setOpen(false)} className={`${btn} bg-[#ef82a1] border-[#9d1915] hover:bg-[#9d1915] hover:text-white`}>{t.cta}</a>
          </div>
          <button type="button" onClick={() => setLang(lang === "tr" ? "en" : "tr")} aria-label={t.langLabel}
            className="flex items-center gap-1 rounded-full border-2 border-[#9d1915] bg-white p-1 text-sm font-extrabold">
            <span className={pill(lang === "tr")}>TR</span><span aria-hidden className="text-[#9d1915]">|</span><span className={pill(lang === "en")}>EN</span>
          </button>
          <button className="md:hidden text-[#9d1915]" onClick={() => setOpen(!open)} aria-label={t.menu} aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  const { t } = useLang();
  return (
    <section id="top" className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-6 md:min-h-[calc(100svh-106px)] md:grid-cols-[1.2fr_1fr]">
      <div className="text-left">
        <p className="text-3xl text-[#9d1915] -rotate-2" style={hand}>{t.hi}</p>
        <h1 className="mt-2 text-4xl md:text-5xl font-extrabold leading-tight tracking-tight text-[#9d1915]">
          {t.heroTitle}
        </h1>
        <p className="mt-4 max-w-xl text-base md:text-lg">{t.heroText}</p>
        <div className="mt-6 flex flex-wrap gap-4">
          <a href="#isler" className={`${btn} bg-[#9d1915] border-[#9d1915] text-white`}>{t.heroBtn1}</a>
          <a href="#iletisim" className={`${btn} border-[#9d1915] text-[#9d1915] bg-white`}>{t.heroBtn2}</a>
        </div>
      </div>
      <div className="relative mx-auto flex h-[470px] w-80 max-w-full items-center justify-center md:h-[540px] md:w-[390px]">
        <div className="absolute inset-0 rounded-full bg-[#ef82a1]" />
        <motion.img src={img("beyza-hero")} alt={t.heroAlt} className="relative h-[92%] w-[95%] object-contain"
          animate={{ y: [0, -18, 0], rotate: [-1, 1, -1] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} />
      </div>
    </section>
  );
}

function Marquee() {
  const { t } = useLang();
  const text = `${t.marquee} `;
  const row = (cls, reverse) => (
    <div className={`overflow-hidden py-3 ${cls}`}>
      <div className="serit flex whitespace-pre text-2xl font-extrabold" style={{ animationDirection: reverse ? "reverse" : "normal" }}>
        <span>{text.repeat(3)}</span><span aria-hidden>{text.repeat(3)}</span>
      </div>
    </div>
  );
  return (
    <div className="my-6 -rotate-1">
      {row("bg-[#9d1915] text-white")}
      {row("bg-[#ef82a1] text-[#1a1a1a]", true)}
    </div>
  );
}

function Portfolio() {
  const { t, lang } = useLang();
  const [filter, setFilter] = useState("all");
  const [active, setActive] = useState(null);
  const list = PROJECTS.filter((p) => filter === "all" || p.cat === filter);

  useEffect(() => {
    if (!active) return;
    const esc = (e) => e.key === "Escape" && setActive(null);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", esc);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", esc); };
  }, [active]);

  // Görsel eklemek için bu bloğun yerine <img> koyabilirsin
  const Art = ({ p }) => (
    <div className="relative h-56 overflow-hidden" style={{ background: p.colors[0] }}>
      <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full" style={{ background: p.colors[1] }} />
      <div className="absolute -bottom-10 left-8 h-32 w-32 rotate-12" style={{ background: p.colors[3] }} />
      <span className="absolute inset-0 grid place-items-center px-4 text-center text-4xl font-extrabold" style={{ color: p.titleColor || p.colors[2] }}>{p.title}</span>
    </div>
  );
  const Swatches = ({ colors }) => (
    <div className="flex h-8">{colors.map((c) => <span key={c} title={c} className="flex-1" style={{ background: c }} />)}</div>
  );

  return (
    <section id="isler" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className={h2}>{t.worksTitle}</h2>
      <div className="my-8 flex flex-wrap gap-3">
        {Object.entries(t.filters).map(([f, label]) => (
          <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f}
            className={`${btn} !px-5 !py-2 border-[#9d1915] ${filter === f ? "bg-[#9d1915] text-white" : "bg-white text-[#9d1915]"}`}>{label}</button>
        ))}
      </div>
      <motion.div layout className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.button layout key={p.title} onClick={() => setActive(p)}
              initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.85 }}
              whileHover={{ y: -10, rotate: -1.5 }}
              className="overflow-hidden rounded-3xl border-2 border-[#1a1a1a] bg-white text-left">
              <Art p={p} />
              <Swatches colors={p.colors} />
              <div className="p-5"><h3 className="text-xl font-extrabold">{p.title}</h3><p className="text-[#9d1915]">{t.filters[p.cat]}</p></div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {active && (
          <motion.div className="fixed inset-0 z-50 grid place-items-center bg-[#1a1a1a]/70 p-4" onClick={() => setActive(null)}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div role="dialog" aria-modal="true" aria-label={active.title} onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.7, rotate: -5 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0.7 }}
              className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-[#fdeff2]">
              <Art p={active} />
              <button autoFocus onClick={() => setActive(null)} aria-label={t.close} className="absolute right-3 top-3 rounded-full bg-white p-2"><X /></button>
              <div className="p-6">
                <h3 className="text-3xl font-extrabold text-[#9d1915]">{active.title}</h3>
                <p className="mt-3">{active[lang].text}</p>
                <p className="mt-3 font-bold">{t.scope}: {active[lang].work}</p>
                <div className="mt-5 grid grid-cols-4 gap-2">
                  {active.colors.map((c) => (
                    <div key={c} className="text-center text-xs font-bold"><div className="mb-1 h-14 rounded-xl border" style={{ background: c }} />{c}</div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Services() {
  const { t } = useLang();
  const items = t.services.map((x, i) => ({ ...SERVICE_STYLE[i], ...x }));
  return (
    <section id="hizmetler" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className={h2}>{t.servicesTitle}</h2>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ icon: Icon, title, text, cls }, i) => (
          <motion.div key={title} data-cursor whileHover={{ y: -14, rotate: i % 2 ? 3 : -3 }} transition={{ type: "spring", stiffness: 300, damping: 10 }}
            className={`rounded-[2rem] border-2 border-[#9d1915] p-6 ${cls}`}>
            <Icon size={40} />
            <h3 className="mt-6 text-2xl font-extrabold">{title}</h3>
            <p className="mt-2">{text}</p>
          </motion.div>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        {TOOLS.map((t) => (
          <motion.span key={t} data-cursor whileHover={{ scale: 1.15, rotate: 6 }} className="rounded-full bg-white px-6 py-3 font-bold shadow-[4px_4px_0_#ef82a1]">{t}</motion.span>
        ))}
      </div>
    </section>
  );
}

function About() {
  const { t } = useLang();
  const [bursts, setBursts] = useState([]);
  const boom = () => {
    const id = Date.now() + Math.random();
    const bits = Array.from({ length: 50 }, (_, i) => ({
      x: (Math.random() - 0.5) * window.innerWidth,
      y: (Math.random() - 0.6) * window.innerHeight,
      icon: ["♥", "★", "●", "■"][i % 4],
      color: ["#9d1915", "#ef82a1", "#f4c430", "#1746a2"][(i * 3) % 4],
    }));
    setBursts((b) => [...b, { id, bits }]);
    setTimeout(() => setBursts((b) => b.filter((s) => s.id !== id)), 1600);
  };
  return (
    <section id="hakkimda" className="bg-white py-12">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-2">
        <div>
          <div className="mb-3 h-28 w-28 overflow-hidden rounded-full border-8 border-[#ef82a1] bg-[#fdeff2]">
            <img src={img("beyza-avatar")} alt={t.avatarAlt} className="h-full w-full object-cover" />
          </div>
          <h2 className={`${h2} md:!text-5xl`}>{t.aboutTitle}</h2>
          <p className="mt-3 text-base">{t.about}</p>
          <p className="mt-3 text-2xl text-[#9d1915]" style={hand}>{t.aboutHand}</p>
          <button onClick={boom} className={`${btn} mt-4 bg-[#ef82a1] border-[#9d1915]`}><Zap size={20} /> {t.energy}</button>
        </div>
        <img src={img("beyza-kahve")} alt={t.coffeeAlt} className="mx-auto h-auto max-h-[440px] md:max-h-[470px] w-auto max-w-full object-contain" />
      </div>
      <div aria-hidden className="pointer-events-none fixed inset-0 z-[90] overflow-hidden">
        {bursts.flatMap((s) => s.bits.map((p, i) => (
          <motion.span key={`${s.id}-${i}`} className="absolute left-1/2 top-1/2 text-3xl" style={{ color: p.color }}
            initial={{ x: 0, y: 0, opacity: 1, scale: 0 }} animate={{ x: p.x, y: p.y, opacity: 0, scale: 1.5, rotate: p.x }}
            transition={{ duration: 1.5, ease: "easeOut" }}>{p.icon}</motion.span>
        )))}
      </div>
    </section>
  );
}

function Contact({ sectionRef }) {
  const { t } = useLang();
  const [tags, setTags] = useState([]);
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const toggle = (i) => setTags((s) => (s.includes(i) ? s.filter((x) => x !== i) : [...s, i]));
  const labels = tags.map((i) => t.tags[i]).join(", ");
  const send = (e) => {
    e.preventDefault();
    window.open(wa(t.waMsg(name, labels, msg)), "_blank", "noopener");
  };
  const field = "w-full rounded-2xl border-2 border-[#9d1915] bg-white p-4 outline-none focus:ring-4 focus:ring-[#ef82a1]";
  return (
    <section id="iletisim" ref={sectionRef} className="mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-[1.4fr_1fr]">
      <form onSubmit={send} className="space-y-4">
        <h2 className={h2}>{t.contactTitle}</h2>
        <p className="font-bold">{t.question}</p>
        <div className="flex flex-wrap gap-2">
          {t.tags.map((label, i) => (
            <button type="button" key={i} onClick={() => toggle(i)} aria-pressed={tags.includes(i)}
              className={`${btn} !px-4 !py-2 text-sm whitespace-nowrap border-[#9d1915] ${tags.includes(i) ? "bg-[#9d1915] text-white" : "bg-white"}`}>{label}</button>
          ))}
        </div>
        <input required aria-label={t.name} placeholder={t.name} value={name} onChange={(e) => setName(e.target.value)} className={field} />
        <textarea required aria-label={t.message} placeholder={t.message} rows={4} value={msg} onChange={(e) => setMsg(e.target.value)} className={field} />
        <button className={`${btn} bg-[#9d1915] border-[#9d1915] text-white`}><Send size={18} /> {t.send}</button>
      </form>
      <div className="flex flex-col items-center justify-center gap-6">
        <motion.img src={img("beyza-el-sallama")} alt={t.waveAlt} className="w-64"
          whileInView={{ rotate: [0, -8, 8, -8, 0] }} transition={{ duration: 1.2 }} />
        <motion.a href={wa(t.waQuick(labels))} target="_blank" rel="noreferrer"
          whileHover={{ scale: 1.08, rotate: -3 }} className={`${btn} bg-[#ef82a1] border-[#9d1915] text-lg`}>
          <MessageCircle /> {t.quickBtn}
        </motion.a>
      </div>
    </section>
  );
}

function Footer() {
  const { t } = useLang();
  return (
    <motion.footer initial="hide" whileInView="show" viewport={{ once: true }} className="relative min-h-[220px] overflow-hidden bg-[#9d1915] px-5 py-12 text-white">
      <div className="mx-auto max-w-6xl">
        <img src={img("besa-logo")} alt="BeSa Creative" className="h-20 w-auto rounded-xl bg-white p-2" />
        <p className="mt-4 text-3xl" style={hand}>{t.stayColorful}</p>
        <p className="mt-2 text-sm">© 2027 BeSa Creative</p>
      </div>
      <motion.img src={img("beyza-kaban")} alt={t.peekAlt} className="absolute bottom-0 right-4 w-32 md:w-48"
        variants={{ hide: { y: 150 }, show: { y: 0, transition: { type: "spring", delay: 0.3 } } }} />
    </motion.footer>
  );
}

// Beklenmedik bir hata olursa beyaz ekran yerine hata mesajını gösterir
class ErrorBoundary extends React.Component {
  state = { error: null };
  static getDerivedStateFromError(error) { return { error }; }
  render() {
    if (this.state.error) return <pre style={{ padding: 24, whiteSpace: "pre-wrap", color: "#9d1915" }}>{String(this.state.error)}</pre>;
    return this.props.children;
  }
}

function Site() {
  const contactRef = useRef(null);
  const atContact = useInView(contactRef, { amount: 0.3 });
  const [lang, setLang] = useState("tr");
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  return (
    <LangCtx.Provider value={{ lang, setLang, t: T[lang] }}>
    <MotionConfig reducedMotion="user">
      <style>{CSS}</style>
      <div className="min-h-screen overflow-x-clip bg-[#fdeff2] font-medium text-[#1a1a1a]" style={{ fontFamily: "Montserrat, sans-serif" }}>
        <Cursor waving={atContact} />
        <Navbar />
        <main>
          <Hero />
          <Marquee />
          <Portfolio />
          <Services />
          <About />
          <Contact sectionRef={contactRef} />
        </main>
        <Footer />
      </div>
    </MotionConfig>
    </LangCtx.Provider>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <Site />
    </ErrorBoundary>
  );
}
