import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, MotionConfig, useMotionValue, useSpring, useInView } from "framer-motion";
import { Menu, X, MessageCircle, Send, Zap, Palette, Megaphone, Package, Monitor } from "lucide-react";

// Kendi numaranı yaz: ülke kodu ile, boşluksuz ve + olmadan
const WHATSAPP = "905539638914";
const wa = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
const img = (name) => `/Karakterler/${name}.png`;

const NAV = [["İşlerim", "isler"], ["Hizmetler", "hizmetler"], ["Hakkımda", "hakkimda"]];
const FILTERS = ["Tümü", "Marka Kimliği", "Sosyal Medya", "Ambalaj"];

// Örnek projeler: gerçek işlerinle değiştir
const PROJECTS = [
  { title: "Nar Kafe", cat: "Marka Kimliği", colors: ["#9d1915", "#ef82a1", "#fdeff2", "#1a1a1a"], text: "Mahalle kafesi için sıcak bir logo, menü ve bardak tasarımı.", work: "Logo, menü, kurumsal set" },
  { title: "Limonata Kulübü", cat: "Ambalaj", colors: ["#f4c430", "#2f6b3f", "#fff8dc", "#e4572e"], text: "Raflarda uzaktan seçilen, neşeli bir şişe etiketi serisi.", work: "Etiket, kutu, illüstrasyon" },
  { title: "Pilates Evi", cat: "Sosyal Medya", colors: ["#5b4b8a", "#c9b6e4", "#f7f3ff", "#ff8a65"], text: "Düzenli ve tanınır bir Instagram görünümü için şablon sistemi.", work: "Post ve story şablonları" },
  { title: "Mavi Atölye", cat: "Marka Kimliği", colors: ["#1746a2", "#5f9df7", "#fff7e9", "#ff731d"], text: "Seramik atölyesi için el izini hissettiren bir kimlik.", work: "Logo, damga, kartvizit" },
  { title: "Çıtır Granola", cat: "Ambalaj", colors: ["#7a4419", "#e8a87c", "#fdf0d5", "#386641"], text: "İçindekileri öne çıkaran, iştah açan bir paket tasarımı.", work: "Doypack, etiket" },
  { title: "Festival Günleri", titleColor: "#ffffff", cat: "Sosyal Medya", colors: ["#d7263d", "#1b998b", "#f46036", "#2e294e"], text: "Etkinlik duyuruları için hareketli ve renkli bir kampanya dili.", work: "Afiş, reels kapağı" },
];

const SERVICES = [
  { icon: Megaphone, title: "Sosyal Medya Tasarımı", text: "Akışta durduran post/reels tasarımları, içerik planlaması ve Meta yönetimi.", cls: "bg-[#9d1915] text-white" },
  { icon: Monitor, title: "Web Sitesi Tasarımı", text: "Markana özel, modern, mobil uyumlu ve yüksek enerjili web siteleri.", cls: "bg-[#ef82a1] text-[#1a1a1a]" },
  { icon: Palette, title: "Marka & Kurumsal Kimlik", text: "Logo, kartvizit, menü ve markanın karakterini yansıtan bütünlüklü kimlik.", cls: "bg-white text-[#9d1915]" },
  { icon: Package, title: "Ambalaj & Reklam Afişleri", text: "Rafta öne çıkaran etiket/ambalajlar ve Trendyol vitrin/kampanya afişleri.", cls: "bg-[#1a1a1a] text-[#fdeff2]" },
];
const TOOLS = ["Illustrator", "Photoshop", "InDesign", "Canva", "Figma"];
const TAGS = ["Sosyal Medya", "Web Sitesi", "Marka & Ambalaj", "Diğer"];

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
  const [fine] = useState(() => window.matchMedia("(hover: hover) and (pointer: fine)").matches);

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
  return (
    <header className="sticky top-0 z-40 bg-[#fdeff2]/90 backdrop-blur border-b-2 border-[#9d1915]">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a href="#top"><img src={img("besa-logo")} alt="BeSa Creative" className="h-20 w-auto" /></a>
        <button className="md:hidden text-[#9d1915]" onClick={() => setOpen(!open)} aria-label="Menü" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
        <div className={`${open ? "flex" : "hidden"} md:flex absolute md:static left-0 top-full w-full md:w-auto flex-col md:flex-row items-center gap-6 bg-[#fdeff2] md:bg-transparent p-5 md:p-0 font-bold`}>
          {NAV.map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="hover:text-[#9d1915]">{label}</a>
          ))}
          <a href="#iletisim" onClick={() => setOpen(false)} className={`${btn} bg-[#ef82a1] border-[#9d1915] hover:bg-[#9d1915] hover:text-white`}>Birlikte Çalışalım</a>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="mx-auto grid max-w-6xl items-center gap-8 px-5 py-6 md:min-h-[calc(100svh-106px)] md:grid-cols-[1.2fr_1fr]">
      <div className="text-left">
        <p className="text-3xl text-[#9d1915] -rotate-2" style={hand}>Merhaba, ben Beyza!</p>
        <h1 className="mt-2 text-4xl md:text-5xl font-extrabold leading-tight tracking-tight text-[#9d1915]">
          Sosyal Medyadan Web’e: Markanı Tasarımla Büyütüyorum
        </h1>
        <p className="mt-4 max-w-xl text-base md:text-lg">BeSa Creative’in kurucusu olarak; sosyal medya tasarımlarından web sitelerine, marka kimliğinden pazaryeri vitrinlerine kadar markanın tüm yaratıcı dünyasını inşa ediyorum.</p>
        <div className="mt-6 flex flex-wrap gap-4">
          <a href="#isler" className={`${btn} bg-[#9d1915] border-[#9d1915] text-white`}>İşlerime Bak</a>
          <a href="#iletisim" className={`${btn} border-[#9d1915] text-[#9d1915] bg-white`}>Projeni Anlat</a>
        </div>
      </div>
      <div className="relative mx-auto flex h-[470px] w-80 max-w-full items-center justify-center md:h-[540px] md:w-[390px]">
        <div className="absolute inset-0 rounded-full bg-[#ef82a1]" />
        <motion.img src={img("beyza-hero")} alt="Beyza illüstrasyonu" className="relative h-[92%] w-[95%] object-contain"
          animate={{ y: [0, -18, 0], rotate: [-1, 1, -1] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} />
      </div>
    </section>
  );
}

function Marquee() {
  const text = "SOSYAL MEDYA TASARIMI ★ WEB SİTESİ TASARIMI ★ MARKA KİMLİĞİ ★ META & İÇERİK YÖNETİMİ ★ TRENDYOL AFİŞLERİ ★ AMBALAJ & ETİKET ★ KURUMSAL KİMLİK ★ ";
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
  const [filter, setFilter] = useState("Tümü");
  const [active, setActive] = useState(null);
  const list = PROJECTS.filter((p) => filter === "Tümü" || p.cat === filter);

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
      <h2 className={h2}>İşlerim</h2>
      <div className="my-8 flex flex-wrap gap-3">
        {FILTERS.map((f) => (
          <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f}
            className={`${btn} !px-5 !py-2 border-[#9d1915] ${filter === f ? "bg-[#9d1915] text-white" : "bg-white text-[#9d1915]"}`}>{f}</button>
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
              <div className="p-5"><h3 className="text-xl font-extrabold">{p.title}</h3><p className="text-[#9d1915]">{p.cat}</p></div>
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
              <button autoFocus onClick={() => setActive(null)} aria-label="Kapat" className="absolute right-3 top-3 rounded-full bg-white p-2"><X /></button>
              <div className="p-6">
                <h3 className="text-3xl font-extrabold text-[#9d1915]">{active.title}</h3>
                <p className="mt-3">{active.text}</p>
                <p className="mt-3 font-bold">Kapsam: {active.work}</p>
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
  return (
    <section id="hizmetler" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className={h2}>Hizmetler ve araçlarım</h2>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map(({ icon: Icon, title, text, cls }, i) => (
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
            <img src={img("beyza-avatar")} alt="Beyza'nın portresi" className="h-full w-full object-cover" />
          </div>
          <h2 className={`${h2} md:!text-5xl`}>Hakkımda</h2>
          <p className="mt-3 text-base">Merhaba, ben Beyza! BeSa Creative’in kurucusu olarak markaların görsel dünyasını ve dijital stratejisini kurguluyorum. Sosyal medya tasarımlarından web sitelerine, kurumsal kimlikten içerik üretimine kadar markana enerji katan işler üretiyorum.</p>
          <p className="mt-3 text-2xl text-[#9d1915]" style={hand}>Birlikte kahve içelim, markanı konuşalım.</p>
          <button onClick={boom} className={`${btn} mt-4 bg-[#ef82a1] border-[#9d1915]`}><Zap size={20} /> Enerji Gönder</button>
        </div>
        <img src={img("beyza-kahve")} alt="Kahve içen Beyza" className="mx-auto h-auto max-h-[440px] md:max-h-[470px] w-auto max-w-full object-contain" />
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
  const [tags, setTags] = useState([]);
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const toggle = (t) => setTags((s) => (s.includes(t) ? s.filter((x) => x !== t) : [...s, t]));
  const send = (e) => {
    e.preventDefault();
    window.open(wa(`Merhaba, ben ${name}. İlgilendiğim: ${tags.join(", ") || "henüz karar vermedim"}. ${msg}`), "_blank", "noopener");
  };
  const field = "w-full rounded-2xl border-2 border-[#9d1915] bg-white p-4 outline-none focus:ring-4 focus:ring-[#ef82a1]";
  return (
    <section id="iletisim" ref={sectionRef} className="mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-[1.4fr_1fr]">
      <form onSubmit={send} className="space-y-4">
        <h2 className={h2}>Birlikte çalışalım</h2>
        <p className="font-bold">Neyle ilgileniyorsun? (Birden fazla seçebilirsin)</p>
        <div className="flex flex-wrap gap-2">
          {TAGS.map((t) => (
            <button type="button" key={t} onClick={() => toggle(t)} aria-pressed={tags.includes(t)}
              className={`${btn} !px-4 !py-2 text-sm whitespace-nowrap border-[#9d1915] ${tags.includes(t) ? "bg-[#9d1915] text-white" : "bg-white"}`}>{t}</button>
          ))}
        </div>
        <input required aria-label="Adın" placeholder="Adın" value={name} onChange={(e) => setName(e.target.value)} className={field} />
        <textarea required aria-label="Mesajın" placeholder="Projenden bahset" rows={4} value={msg} onChange={(e) => setMsg(e.target.value)} className={field} />
        <button className={`${btn} bg-[#9d1915] border-[#9d1915] text-white`}><Send size={18} /> WhatsApp ile Gönder</button>
      </form>
      <div className="flex flex-col items-center justify-center gap-6">
        <motion.img src={img("beyza-el-sallama")} alt="El sallayan Beyza" className="w-64"
          whileInView={{ rotate: [0, -8, 8, -8, 0] }} transition={{ duration: 1.2 }} />
        <motion.a href={wa(`Merhaba Beyza! Bir projem var.${tags.length ? ` İlgilendiğim: ${tags.join(", ")}.` : ""}`)} target="_blank" rel="noreferrer"
          whileHover={{ scale: 1.08, rotate: -3 }} className={`${btn} bg-[#ef82a1] border-[#9d1915] text-lg`}>
          <MessageCircle /> WhatsApp'tan Hızlıca Yaz
        </motion.a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <motion.footer initial="hide" whileInView="show" viewport={{ once: true }} className="relative min-h-[220px] overflow-hidden bg-[#9d1915] px-5 py-12 text-white">
      <div className="mx-auto max-w-6xl">
        <img src={img("besa-logo")} alt="BeSa Creative" className="h-20 w-auto rounded-xl bg-white p-2" />
        <p className="mt-4 text-3xl" style={hand}>Renkli kal!</p>
        <p className="mt-2 text-sm">© 2027 BeSa Creative</p>
      </div>
      <motion.img src={img("beyza-kaban")} alt="Köşeden bakan Beyza" className="absolute bottom-0 right-4 w-32 md:w-48"
        variants={{ hide: { y: 150 }, show: { y: 0, transition: { type: "spring", delay: 0.3 } } }} />
    </motion.footer>
  );
}

export default function App() {
  const contactRef = useRef(null);
  const atContact = useInView(contactRef, { amount: 0.3 });
  return (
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
  );
}
