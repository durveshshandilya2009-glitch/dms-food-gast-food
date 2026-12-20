import { useEffect, useRef, useState } from "react";
import {
  UtensilsCrossed, MapPin, Clock, Phone, Mail, Star, ChevronLeft, ChevronRight,
  X, Menu as MenuIcon, Quote, ArrowRight, Wine, Leaf, Flame, Send,
} from "lucide-react";

/* ---------------------------------- data ---------------------------------- */

const NAV = [
  { id: "home", label: "Home" },
  { id: "menu", label: "Our Menu" },
  { id: "about", label: "About Us" },
  { id: "gallery", label: "Gallery" },
  { id: "reviews", label: "Reviews" },
  { id: "contact", label: "Contact" },
];

const HERO_IMAGES = ["/images/hero.jpg", "/images/gallery-interior.jpg", "/images/dish-steak.jpg"];

type Dish = { name: string; desc: string; price: string; img: string; tag?: string };
const MENU: Record<string, Dish[]> = {
  Starters: [
    { name: "Burrata & Heirloom Tomato", desc: "Creamy burrata, basil oil, balsamic pearls, charcoal sourdough", price: "$18", img: "/images/dish-burrata.jpg", tag: "Vegetarian" },
    { name: "Butter-Poached Lobster Tail", desc: "Drawn butter, lemon ash, oscietra caviar", price: "$58", img: "/images/dish-lobster.jpg", tag: "Signature" },
  ],
  Mains: [
    { name: "Black Truffle Risotto", desc: "Carnaroli rice, shaved Périgord truffle, parmesan foam", price: "$28", img: "/images/dish-risotto.jpg", tag: "Chef's Pick" },
    { name: "Charred Ribeye, Aged 45 Days", desc: "Smoked bone-marrow butter, rosemary, flaky salt", price: "$46", img: "/images/dish-steak.jpg", tag: "Signature" },
    { name: "Pan-Seared Salmon", desc: "Crispy skin, saffron cream, charred leek, microgreens", price: "$34", img: "/images/dish-salmon.jpg" },
    { name: "Tagliatelle al Ragù", desc: "Hand-cut pasta, 8-hour braised beef, aged pecorino", price: "$26", img: "/images/dish-pasta.jpg" },
  ],
  Desserts: [
    { name: "Valrhona Fondant", desc: "Molten dark chocolate, gold leaf, vanilla bean ice cream", price: "$14", img: "/images/dish-dessert.jpg", tag: "Must Try" },
  ],
};

const GALLERY = [
  { src: "/images/hero.jpg", caption: "The evening spread" },
  { src: "/images/gallery-interior.jpg", caption: "The dining room" },
  { src: "/images/dish-steak.jpg", caption: "45-day aged ribeye" },
  { src: "/images/gallery-cocktail.jpg", caption: "Smoked amber old fashioned" },
  { src: "/images/dish-risotto.jpg", caption: "Black truffle risotto" },
  { src: "/images/dish-lobster.jpg", caption: "Butter-poached lobster" },
  { src: "/images/dish-dessert.jpg", caption: "Valrhona fondant" },
  { src: "/images/about.jpg", caption: "Chef at the pass" },
];

const REVIEWS = [
  { name: "Amelia Hart", role: "Food Critic, The Evening Plate", text: "A candlelit masterclass. The truffle risotto alone justifies the reservation waitlist — DMS FOOD GAST FOOD is the most exciting table in the city right now.", stars: 5 },
  { name: "Daniel Okafor", role: "Regular Guest", text: "From the first amuse-bouche to the gold-leaf fondant, every course felt composed rather than cooked. Service that anticipates, never intrudes.", stars: 5 },
  { name: "Sofia Marchetti", role: "Travel & Dining Writer", text: "Dark wood, amber light, and a ribeye I still dream about. The room hums quietly; the flavours speak loudly. Book the corner table if you can.", stars: 5 },
  { name: "James Whitfield", role: "First-time Visitor", text: "Celebrated our anniversary here. They plated a custom dessert with a message in chocolate script — we will be back every year.", stars: 4 },
];

const WHATSAPP_URL =
  "https://wa.me/15550142090?text=" +
  encodeURIComponent("Hello DMS FOOD GAST FOOD! I would like to enquire about a reservation.");

/* ------------------------------ reveal hook ------------------------------- */

function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("is-visible")),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

/* --------------------------------- navbar --------------------------------- */

function Navbar({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      let cur = "home";
      for (const n of NAV) {
        const el = document.getElementById(n.id);
        if (el && el.getBoundingClientRect().top <= 120) cur = n.id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${scrolled ? "bg-[hsl(var(--bg))]/92 backdrop-blur-md border-b border-[hsl(var(--line))]" : "bg-transparent"}`}>
      <div className="mx-auto max-w-7xl px-5 md:px-8 flex items-center justify-between h-16 md:h-20">
        <a href="#home" onClick={(e) => { e.preventDefault(); scrollTo("home"); }} className="flex items-center gap-2.5" aria-label="DMS FOOD GAST FOOD — home">
          <UtensilsCrossed className="w-5 h-5 text-[hsl(var(--gold))]" />
          <span className="font-display text-base md:text-lg tracking-[0.14em] text-[hsl(var(--ink))]">
            DMS <span className="text-[hsl(var(--gold))]">FOOD GAST FOOD</span>
          </span>
        </a>
        <nav className="hidden lg:flex items-center gap-8" aria-label="Primary">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={(e) => { e.preventDefault(); scrollTo(n.id); }}
              className={`label gold-underline !text-[0.68rem] ${active === n.id ? "active" : ""}`}>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button className="btn-gold hidden md:inline-flex !min-h-11 !px-6" onClick={() => scrollTo("contact")}>
            Book a Table
          </button>
          <button className="lg:hidden p-2.5 min-w-[44px] min-h-[44px] grid place-items-center text-[hsl(var(--ink))]" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="lg:hidden bg-[hsl(var(--bg-raise))] border-t border-[hsl(var(--line))]" aria-label="Mobile">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={(e) => { e.preventDefault(); setOpen(false); scrollTo(n.id); }}
              className="block px-6 py-4 label !text-xs border-b border-[hsl(var(--line))]">
              {n.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

/* ----------------------------------- hero ---------------------------------- */

function Hero() {
  return (
    <section id="home" className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
      {HERO_IMAGES.map((src, i) => (
        <div key={src} className="hero-slide absolute inset-0" style={{ animationDelay: `${i * 6}s` }} aria-hidden="true">
          <img src={src} alt="" className="w-full h-full object-cover" loading={i === 0 ? "eager" : "lazy"} />
        </div>
      ))}
      <div className="absolute inset-0 bg-[hsl(var(--bg))]/75" aria-hidden="true" />
      <div className="relative z-10 text-center px-5 max-w-3xl mx-auto pt-24 pb-16">
        <p className="label reveal is-visible mb-6">Est. 2012 · Fine Dining · City Old Harbour</p>
        <h1 className="font-display text-5xl md:text-7xl leading-[1.08] text-balance text-[hsl(var(--ink))]">
          Where Fire Meets <span className="text-[hsl(var(--gold))]">Finesse</span>
        </h1>
        <p className="mt-6 text-lg md:text-xl text-[hsl(var(--ink-dim))] max-w-xl mx-auto">
          Seasonal cuisine, candlelit evenings and a menu written each dawn by the market — welcome to DMS FOOD GAST FOOD.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="btn-gold w-full sm:w-auto" onClick={() => scrollTo("menu")}>
            Explore the Menu <ArrowRight className="w-4 h-4" />
          </button>
          <button className="btn-ghost w-full sm:w-auto" onClick={() => scrollTo("about")}>Our Story</button>
        </div>
      </div>
      <button onClick={() => scrollTo("menu")} aria-label="Scroll down"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-[hsl(var(--gold))] float-soft p-3">
        <svg width="22" height="34" viewBox="0 0 22 34" fill="none" aria-hidden="true">
          <rect x="1" y="1" width="20" height="32" rx="10" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="11" cy="10" r="2.5" fill="currentColor" />
        </svg>
      </button>
    </section>
  );
}

function Ticker() {
  const items = ["Chef's Tasting Menu — 7 Courses $95", "Wine Pairings by Our Sommelier", "Open Tue – Sun from 5 PM", "Private Dining for 12 Guests", "Seasonal Truffle Menu Now Serving"];
  const row = items.map((t, i) => (
    <span key={i} className="flex items-center gap-6 pr-6 shrink-0">
      <span className="font-display text-lg md:text-xl text-[hsl(var(--bg))] whitespace-nowrap">{t}</span>
      <UtensilsCrossed className="w-4 h-4 text-[hsl(var(--bg))]/70 shrink-0" />
    </span>
  ));
  return (
    <div className="marquee overflow-hidden bg-[hsl(var(--gold))] py-3.5 border-y border-[hsl(var(--gold-deep))]" aria-hidden="true">
      <div className="marquee-track flex w-max">{row}{row}</div>
    </div>
  );
}

/* ----------------------------------- about --------------------------------- */

function About() {
  return (
    <section id="about" className="py-24 md:py-32 px-5 md:px-8">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 relative reveal">
          <img src="/images/about.jpg" alt="Our chef plating a dish" className="w-full aspect-[4/5] object-cover" loading="lazy" />
          <div className="absolute -bottom-6 -right-4 md:-right-6 bg-[hsl(var(--bg-elev))] border border-[hsl(var(--gold-deep))] px-6 py-5">
            <p className="font-display text-4xl text-[hsl(var(--gold))]">14<span className="text-2xl">yrs</span></p>
            <p className="label mt-1">Of Craft</p>
          </div>
        </div>
        <div className="lg:col-span-6 lg:col-start-7 reveal">
          <p className="label mb-5">About Us</p>
          <h2 className="font-display text-4xl md:text-5xl leading-tight text-balance">
            A Kitchen Built on Ember, Patience &amp; Produce
          </h2>
          <p className="mt-6 text-[hsl(var(--ink-dim))] text-lg">
            DMS FOOD GAST FOOD began in 2012 as a twelve-seat dining room above the old harbour. Our kitchen still
            cooks the way the building once smelled — over open embers, with produce chosen each morning from the
            market below and a menu rewritten whenever the seasons ask us to.
          </p>
          <p className="mt-4 text-[hsl(var(--ink-dim))]">
            Nothing here is decorated to impress; everything is cooked to be remembered. Our sommelier keeps a
            cellar of small-grower wines, and our pastry corner works in Valrhona, brown butter and gold leaf.
          </p>
          <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
            {[
              { icon: Flame, t: "Ember-fired", d: "Open-flame kitchen" },
              { icon: Leaf, t: "Market-fresh", d: "Daily at 6 AM" },
              { icon: Wine, t: "400+ labels", d: "Curated cellar" },
            ].map((f) => (
              <div key={f.t}>
                <f.icon className="w-6 h-6 text-[hsl(var(--gold))]" />
                <p className="mt-3 font-display text-lg">{f.t}</p>
                <p className="text-sm text-[hsl(var(--ink-dim))]">{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------ menu --------------------------------- */

function MenuSection() {
  const cats = Object.keys(MENU);
  const [cat, setCat] = useState(cats[0]);
  return (
    <section id="menu" className="py-24 md:py-32 px-5 md:px-8 bg-[hsl(var(--bg-raise))] border-y border-[hsl(var(--line))]">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 reveal">
          <div>
            <p className="label mb-5">Our Food Menu</p>
            <h2 className="font-display text-4xl md:text-5xl text-balance">Plated This Season</h2>
          </div>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Menu categories">
            {cats.map((c) => (
              <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)}
                className={`px-5 min-h-[44px] text-xs uppercase tracking-[0.2em] font-medium transition-all duration-200 border ${
                  cat === c ? "bg-[hsl(var(--gold))] text-[hsl(var(--bg))] border-[hsl(var(--gold))]"
                           : "border-[hsl(var(--gold-deep))] text-[hsl(var(--ink-dim))] hover:text-[hsl(var(--gold-soft))] hover:border-[hsl(var(--gold))]"}`}>
                {c}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {MENU[cat].map((d, i) => (
            <article key={d.name} className="reveal group" style={{ transitionDelay: `${i * 70}ms` }}>
              <div className="relative overflow-hidden">
                <img src={d.img} alt={d.name} loading="lazy"
                  className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-105" />
                {d.tag && (
                  <span className="absolute top-3 left-3 bg-[hsl(var(--gold))] text-[hsl(var(--bg))] text-[0.62rem] uppercase tracking-[0.18em] font-semibold px-3 py-1.5">
                    {d.tag}
                  </span>
                )}
                <span className="absolute bottom-3 right-3 bg-[hsl(var(--bg))]/85 backdrop-blur px-4 py-2 font-display text-xl text-[hsl(var(--gold))]">
                  {d.price}
                </span>
              </div>
              <h3 className="mt-5 font-display text-2xl group-hover:text-[hsl(var(--gold-soft))] transition-colors duration-200">{d.name}</h3>
              <p className="mt-2 text-[hsl(var(--ink-dim))]">{d.desc}</p>
            </article>
          ))}
        </div>
        <p className="mt-12 text-center text-[hsl(var(--ink-dim))] reveal">
          Seven-course tasting menu with wine pairing available —{" "}
          <button className="text-[hsl(var(--gold))] gold-underline" onClick={() => scrollTo("contact")}>enquire with our team</button>.
        </p>
      </div>
    </section>
  );
}

/* ---------------------------------- gallery -------------------------------- */

function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") setLightbox((i) => (i! + 1) % GALLERY.length);
      if (e.key === "ArrowLeft") setLightbox((i) => (i! - 1 + GALLERY.length) % GALLERY.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);
  return (
    <section id="gallery" className="py-24 md:py-32 px-5 md:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center reveal">
          <p className="label mb-5">Food Gallery</p>
          <h2 className="font-display text-4xl md:text-5xl text-balance">Moments from the Room</h2>
        </div>
        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {GALLERY.map((g, i) => (
            <button key={g.src + i} onClick={() => setLightbox(i)} aria-label={`Open photo: ${g.caption}`}
              className={`reveal relative overflow-hidden group focus-visible:outline-offset-4 ${i === 0 ? "col-span-2 row-span-2" : ""}`}
              style={{ transitionDelay: `${(i % 4) * 60}ms` }}>
              <img src={g.src} alt={g.caption} loading="lazy"
                className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${i === 0 ? "aspect-square md:aspect-auto md:h-full" : "aspect-square"}`} />
              <span className="absolute inset-0 bg-[hsl(var(--bg))]/0 group-hover:bg-[hsl(var(--bg))]/45 transition-colors duration-300 grid place-items-end">
                <span className="p-3 text-left w-full text-[hsl(var(--gold-soft))] text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">{g.caption}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
      {lightbox !== null && (
        <div className="fixed inset-0 z-50 bg-[hsl(var(--bg))]/95 backdrop-blur-sm flex flex-col items-center justify-center p-5"
          role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={() => setLightbox(null)}>
          <button className="absolute top-4 right-4 p-3 text-[hsl(var(--ink))] hover:text-[hsl(var(--gold))]" aria-label="Close viewer" onClick={() => setLightbox(null)}>
            <X className="w-7 h-7" />
          </button>
          <img src={GALLERY[lightbox].src} alt={GALLERY[lightbox].caption} className="max-h-[75dvh] max-w-full object-contain" onClick={(e) => e.stopPropagation()} />
          <p className="mt-4 label !text-[hsl(var(--gold-soft))]">{GALLERY[lightbox].caption}</p>
          <div className="mt-4 flex gap-3" onClick={(e) => e.stopPropagation()}>
            <button className="btn-ghost !min-h-11 !px-5" aria-label="Previous photo" onClick={() => setLightbox((lightbox - 1 + GALLERY.length) % GALLERY.length)}><ChevronLeft className="w-4 h-4" /> Prev</button>
            <button className="btn-ghost !min-h-11 !px-5" aria-label="Next photo" onClick={() => setLightbox((lightbox + 1) % GALLERY.length)}>Next <ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>
      )}
    </section>
  );
}

/* ---------------------------------- reviews -------------------------------- */

function Reviews() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((v) => (v + 1) % REVIEWS.length), 5000);
    return () => clearInterval(t);
  }, [paused]);
  const r = REVIEWS[i];
  return (
    <section id="reviews" className="py-24 md:py-32 px-5 md:px-8 bg-[hsl(var(--bg-raise))] border-y border-[hsl(var(--line))]">
      <div className="mx-auto max-w-3xl text-center" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <p className="label mb-5 reveal">Customer Reviews</p>
        <Quote className="w-10 h-10 mx-auto text-[hsl(var(--gold))] reveal" aria-hidden="true" />
        <div key={i} className="reveal is-visible mt-8">
          <div className="flex justify-center gap-1" aria-label={`${r.stars} out of 5 stars`}>
            {Array.from({ length: 5 }).map((_, s) => (
              <Star key={s} className={`w-5 h-5 ${s < r.stars ? "text-[hsl(var(--gold))] fill-[hsl(var(--gold))]" : "text-[hsl(var(--line))]"}`} />
            ))}
          </div>
          <blockquote className="mt-6 font-display text-2xl md:text-3xl leading-relaxed text-balance">“{r.text}”</blockquote>
          <p className="mt-6 label !text-[hsl(var(--ink))]">{r.name}</p>
          <p className="mt-1 text-sm text-[hsl(var(--ink-dim))]">{r.role}</p>
        </div>
        <div className="mt-10 flex items-center justify-center gap-4">
          <button aria-label="Previous review" className="p-3 min-w-[44px] min-h-[44px] border border-[hsl(var(--gold-deep))] text-[hsl(var(--ink))] hover:border-[hsl(var(--gold))] hover:text-[hsl(var(--gold))] transition-colors"
            onClick={() => setI((i - 1 + REVIEWS.length) % REVIEWS.length)}>
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex gap-2">
            {REVIEWS.map((_, d) => (
              <button key={d} aria-label={`Go to review ${d + 1}`} onClick={() => setI(d)}
                className={`h-2 rounded-full transition-all duration-300 ${d === i ? "w-8 bg-[hsl(var(--gold))]" : "w-2 bg-[hsl(var(--gold-deep))] hover:bg-[hsl(var(--gold))]"}`} />
            ))}
          </div>
          <button aria-label="Next review" className="p-3 min-w-[44px] min-h-[44px] border border-[hsl(var(--gold-deep))] text-[hsl(var(--ink))] hover:border-[hsl(var(--gold))] hover:text-[hsl(var(--gold))] transition-colors"
            onClick={() => setI((i + 1) % REVIEWS.length)}>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- contact -------------------------------- */

function Contact() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const ref = useRef<HTMLFormElement>(null);
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (!fd.get("name") || !fd.get("email") || !fd.get("message")) {
      setError("Please fill in your name, email and message.");
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(String(fd.get("email")))) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSent(true);
    ref.current?.reset();
  };
  const inputCls = "w-full bg-[hsl(var(--bg))] border border-[hsl(var(--line))] px-4 py-3.5 text-[hsl(var(--ink))] placeholder:text-[hsl(var(--ink-dim))] focus:border-[hsl(var(--gold))] outline-none transition-colors";
  return (
    <section id="contact" className="py-24 md:py-32 px-5 md:px-8">
      <div className="mx-auto max-w-7xl grid lg:grid-cols-2 gap-14">
        <div className="reveal">
          <p className="label mb-5">Contact Us</p>
          <h2 className="font-display text-4xl md:text-5xl text-balance">Reserve Your Evening</h2>
          <p className="mt-6 text-[hsl(var(--ink-dim))] text-lg max-w-md">
            Tables are released 30 days ahead and the tasting menu seats only 24 guests a night. Send an enquiry and
            our host will confirm within the hour.
          </p>
          <ul className="mt-10 space-y-6">
            {[
              { icon: MapPin, t: "Find Us", d: "12 Amber Lane, Old Harbour District, Riverside City 4001" },
              { icon: Clock, t: "Hours", d: "Tue – Sun · 5:00 PM – 11:30 PM · Kitchen closes 10:30 PM" },
              { icon: Phone, t: "Call", d: "+1 (555) 014-2090", href: "tel:+15550142090" },
              { icon: Mail, t: "Write", d: "reserve@dmsgast.example", href: "mailto:reserve@dmsgast.example" },
            ].map((c) => (
              <li key={c.t} className="flex gap-4">
                <c.icon className="w-5 h-5 mt-1 text-[hsl(var(--gold))] shrink-0" />
                <div>
                  <p className="label !text-[hsl(var(--ink))]">{c.t}</p>
                  {c.href ? (
                    <a href={c.href} className="mt-1 block text-[hsl(var(--ink-dim))] hover:text-[hsl(var(--gold-soft))] transition-colors">{c.d}</a>
                  ) : (
                    <p className="mt-1 text-[hsl(var(--ink-dim))]">{c.d}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
        <form ref={ref} onSubmit={onSubmit} noValidate className="reveal bg-[hsl(var(--bg-raise))] border border-[hsl(var(--line))] p-6 md:p-10 space-y-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="name" className="label block mb-2">Name</label>
              <input id="name" name="name" required autoComplete="name" className={inputCls} placeholder="Your full name" />
            </div>
            <div>
              <label htmlFor="email" className="label block mb-2">Email</label>
              <input id="email" name="email" type="email" required autoComplete="email" className={inputCls} placeholder="you@example.com" />
            </div>
          </div>
          <div>
            <label htmlFor="date" className="label block mb-2">Preferred Date</label>
            <input id="date" name="date" type="date" className={inputCls} />
          </div>
          <div>
            <label htmlFor="message" className="label block mb-2">Message</label>
            <textarea id="message" name="message" required rows={5} className={inputCls} placeholder="Party size, occasion, dietary notes…" />
          </div>
          {error && <p role="alert" className="text-sm text-[hsl(var(--destructive))]">{error}</p>}
          {sent && (
            <p role="status" className="text-sm text-[hsl(var(--gold-soft))] border border-[hsl(var(--gold-deep))] px-4 py-3 bg-[hsl(var(--gold))]/10">
              Thank you — your enquiry has been noted. Our host will reply shortly to confirm your table.
            </p>
          )}
          <button type="submit" className="btn-gold w-full sm:w-auto">
            Send Enquiry <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </section>
  );
}

/* ---------------------------------- footer --------------------------------- */

function Footer() {
  return (
    <footer className="border-t border-[hsl(var(--line))] bg-[hsl(var(--bg-raise))] px-5 md:px-8 pt-16 pb-28 md:pb-16">
      <div className="mx-auto max-w-7xl grid md:grid-cols-3 gap-10">
        <div>
          <p className="font-display text-xl tracking-[0.12em]">DMS <span className="text-[hsl(var(--gold))]">FOOD GAST FOOD</span></p>
          <p className="mt-4 text-sm text-[hsl(var(--ink-dim))] max-w-xs">
            Fine dining in the Old Harbour District. Ember-fired cuisine, a curated cellar and quiet, candlelit evenings since 2012.
          </p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-3 content-start">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={(e) => { e.preventDefault(); scrollTo(n.id); }}
              className="label !text-[hsl(var(--ink-dim))] hover:!text-[hsl(var(--gold))] transition-colors">{n.label}</a>
          ))}
        </nav>
        <div className="content-start">
          <p className="label mb-4">Visit</p>
          <p className="text-sm text-[hsl(var(--ink-dim))]">12 Amber Lane, Old Harbour District<br />Riverside City 4001<br />Tue – Sun · 5 PM – 11:30 PM</p>
        </div>
      </div>
      <p className="mx-auto max-w-7xl mt-12 pt-6 border-t border-[hsl(var(--line))] text-xs text-[hsl(var(--ink-dim))]">
        © 2026 DMS FOOD GAST FOOD. All rights reserved. Sample content — contact details are fictional.
      </p>
    </footer>
  );
}

/* -------------------------------- whatsapp --------------------------------- */

function WhatsAppFloat() {
  return (
    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="Enquire on WhatsApp"
      className="wa-pulse fixed bottom-5 right-5 z-40 grid place-items-center w-14 h-14 rounded-full bg-[hsl(var(--gold))] text-[hsl(var(--bg))] hover:bg-[hsl(var(--gold-soft))] transition-colors"
      style={{ bottom: "max(1.25rem, env(safe-area-inset-bottom))" }}>
      <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.03a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.12.82.83-3.04-.2-.31a8.07 8.07 0 0 1-1.24-4.28c0-4.45 3.62-8.07 8.16-8.07 4.45 0 8.07 3.62 8.07 8.07s-3.62 8.12-8.07 8.12zm4.43-6.05c-.24-.12-1.43-.71-1.66-.79-.22-.08-.38-.12-.55.12-.16.24-.63.79-.77.95-.14.16-.28.18-.53.06-.24-.12-1.02-.38-1.95-1.2-.72-.64-1.2-1.43-1.35-1.67-.14-.24-.01-.37.11-.5.11-.11.24-.28.37-.42.12-.14.16-.24.24-.4.08-.16.04-.31-.02-.43-.06-.12-.55-1.32-.75-1.81-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.66.31-.22.24-.86.84-.86 2.05 0 1.2.87 2.36 1 2.52.12.16 1.72 2.62 4.16 3.68.58.25 1.03.4 1.39.51.58.19 1.11.16 1.53.1.47-.07 1.43-.58 1.63-1.15.2-.56.2-1.05.14-1.15-.06-.1-.22-.16-.46-.28z"/>
      </svg>
    </a>
  );
}

/* ----------------------------------- app ----------------------------------- */

export default function App() {
  const [navOpen, setNavOpen] = useState(false);
  useReveal();
  return (
    <>
      <Navbar open={navOpen} setOpen={setNavOpen} />
      <main>
        <Hero />
        <Ticker />
        <About />
        <MenuSection />
        <Gallery />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
