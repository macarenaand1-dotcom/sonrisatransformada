import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  Sparkles, Smile, Shield, Cpu, Award, Heart, Star, Phone, MapPin, Clock,
  MessageCircle, ChevronDown, Check, ArrowRight, Stethoscope, Baby, Scissors,
  Sun, Layers, Activity, Zap, Quote, Instagram, Facebook,
} from "lucide-react";

import drCertificados from "@/assets/dr-sasson-certificados.png.asset.json";
import drAlineadores from "@/assets/dr-sasson-alineadores.png.asset.json";
import heroSmile from "@/assets/hero-smile.jpg";
import invisibleAligners from "@/assets/invisible-aligners.jpg";
import happyFamily from "@/assets/happy-family.jpg";
import clinicInterior from "@/assets/clinic-interior.jpg";
import pediatric from "@/assets/pediatric.jpg";
import sellantes from "@/assets/sellantes.jpg";
import techScanner from "@/assets/tech-scanner.jpg";
import t1 from "@/assets/testimonial-1.jpg";
import t2 from "@/assets/testimonial-2.jpg";
import t3 from "@/assets/testimonial-3.jpg";
import beforeAfter from "@/assets/before-after.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Bal Harbour Dental Center | Dr. Moisés Sasson — Ortodoncia y Alineadores Invisibles en Panamá" },
      { name: "description", content: "Centro odontológico premium en Bal Harbour, Ciudad de Panamá. Alineadores invisibles, ortodoncia, diseño de sonrisa y más con el Dr. Moisés Sasson, +20 años de experiencia." },
      { property: "og:title", content: "Bal Harbour Dental Center | Dr. Moisés Sasson" },
      { property: "og:description", content: "Transforma tu sonrisa con tecnología 3D y especialistas certificados. Agenda tu evaluación por WhatsApp." },
      { property: "og:type", content: "website" },
      { property: "og:image", content: heroSmile },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: heroSmile },
    ],
  }),
  component: LandingPage,
});

const WHATSAPP_NUMBER = "50766140017";
const WHATSAPP_MSG = encodeURIComponent("Hola, quiero agendar una evaluación para mejorar mi sonrisa.");
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`;

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

function Reveal({ children, delay = 0, as: As = "div", className = "" }: { children: React.ReactNode; delay?: number; as?: any; className?: string }) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <As
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-[900ms] ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"} ${className}`}
    >
      {children}
    </As>
  );
}

function Counter({ to, suffix = "", duration = 2000 }: { to: number; suffix?: string; duration?: number }) {
  const { ref, visible } = useReveal<HTMLSpanElement>();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!visible) return;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      setN(Math.floor(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible, to, duration]);
  return <span ref={ref}>{n.toLocaleString()}{suffix}</span>;
}

function WhatsAppButton({ children, variant = "primary", className = "" }: { children: React.ReactNode; variant?: "primary" | "ghost" | "white"; className?: string }) {
  const base = "group inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-sm font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5";
  const styles = {
    primary: "bg-brand text-white shadow-glow hover:shadow-[0_40px_100px_-20px_color-mix(in_oklab,var(--teal)_55%,transparent)]",
    ghost: "glass-card text-navy hover:bg-white",
    white: "bg-white text-navy hover:bg-ice shadow-soft",
  } as const;
  return (
    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={`${base} ${styles[variant]} ${className}`}>
      {children}
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
    </a>
  );
}

function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chatear por WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-[oklch(0.68_0.17_150)] text-white shadow-[0_20px_50px_-10px_rgba(37,211,102,0.6)] animate-pulse-glow hover:scale-110 transition-transform duration-300"
    >
      <svg viewBox="0 0 24 24" className="h-8 w-8" fill="currentColor" aria-hidden>
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.198-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.247-.694.247-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    </a>
  );
}

function Nav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 pt-4">
      <div className="mx-auto max-w-6xl glass-card rounded-full px-6 py-3 flex items-center justify-between shadow-card">
        <a href="#top" className="flex items-center gap-2 min-w-0">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand text-white">
            <Sparkles className="h-4 w-4" />
          </div>
          <div className="leading-tight min-w-0">
            <div className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground truncate">Bal Harbour</div>
            <div className="font-display font-extrabold text-navy text-sm truncate">Dental Center</div>
          </div>
        </a>
        <nav className="hidden lg:flex items-center gap-7 text-sm text-foreground/80">
          <a href="#tratamientos" className="hover:text-teal transition-colors">Tratamientos</a>
          <a href="#proceso" className="hover:text-teal transition-colors">Proceso</a>
          <a href="#especialista" className="hover:text-teal transition-colors">Especialista</a>
          <a href="#resenas" className="hover:text-teal transition-colors">Reseñas</a>
          <a href="#faq" className="hover:text-teal transition-colors">FAQ</a>
        </nav>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hidden sm:inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-xs font-semibold text-white shadow-soft hover:-translate-y-0.5 transition-transform">
          <MessageCircle className="h-4 w-4" /> Agendar
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-hero relative overflow-hidden pt-36 pb-24 lg:pt-44 lg:pb-32">
      {/* floating ornaments */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 -left-20 h-80 w-80 rounded-full bg-[color-mix(in_oklab,var(--teal)_25%,transparent)] blur-3xl animate-float-slow" />
        <div className="absolute top-40 right-0 h-96 w-96 rounded-full bg-[color-mix(in_oklab,var(--navy)_18%,transparent)] blur-3xl animate-float" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-[color-mix(in_oklab,var(--teal)_15%,transparent)] blur-3xl animate-float-slow" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 grid lg:grid-cols-[1.05fr_1fr] gap-12 items-center">
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full glass-card px-4 py-2 text-xs font-semibold tracking-wide text-navy shadow-card">
              <Star className="h-3.5 w-3.5 fill-teal text-teal" /> Más de 15.000 sonrisas transformadas
            </span>
          </Reveal>
          <Reveal delay={120}>
            <h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-display font-black leading-[1.02] text-navy">
              La sonrisa que <span className="text-gradient">siempre has soñado</span> empieza hoy.
            </h1>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground leading-relaxed">
              Transformamos sonrisas con alineadores invisibles, ortodoncia moderna y tratamientos dentales avanzados para que vuelvas a sonreír con confianza.
            </p>
          </Reveal>
          <Reveal delay={360}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <WhatsAppButton>Agendar evaluación</WhatsAppButton>
              <WhatsAppButton variant="ghost">Hablar por WhatsApp</WhatsAppButton>
            </div>
          </Reveal>
          <Reveal delay={480}>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2"><div className="flex">{Array.from({length:5}).map((_,i)=><Star key={i} className="h-4 w-4 fill-teal text-teal"/>)}</div> Excelentes reseñas</div>
              <div className="flex items-center gap-2"><Shield className="h-4 w-4 text-teal" /> Especialistas certificados</div>
              <div className="flex items-center gap-2"><Cpu className="h-4 w-4 text-teal" /> Tecnología digital avanzada</div>
            </div>
          </Reveal>
        </div>

        <div className="relative">
          <Reveal delay={200} className="relative">
            <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-[2.5rem] shadow-glow ring-1 ring-white/60">
              <img src={heroSmile} alt="Paciente sonriendo con seguridad" className="h-full w-full object-cover" width={1024} height={1280} />
              <div className="absolute inset-0 bg-gradient-to-tr from-navy/30 via-transparent to-transparent" />
            </div>
            {/* floating card 1 */}
            <div className="absolute -left-6 top-10 glass-card rounded-2xl p-3 shadow-soft animate-float w-44">
              <div className="flex items-center gap-3">
                <img src={invisibleAligners} alt="" width={56} height={56} className="h-14 w-14 rounded-xl object-cover" loading="lazy" />
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-muted-foreground">Tratamiento</div>
                  <div className="text-xs font-semibold text-navy">Alineadores invisibles</div>
                </div>
              </div>
            </div>
            {/* floating card 2 */}
            <div className="absolute -right-4 bottom-12 glass-card rounded-2xl p-4 shadow-soft animate-float-slow w-52">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-brand text-white"><Award className="h-5 w-5" /></div>
                <div>
                  <div className="text-xl font-display font-extrabold text-navy leading-none"><Counter to={20} suffix="+" /></div>
                  <div className="text-[11px] text-muted-foreground">años de experiencia</div>
                </div>
              </div>
            </div>
            {/* floating mini chip */}
            <div className="absolute right-8 -top-4 glass-card rounded-full px-4 py-2 text-xs font-semibold text-navy shadow-card animate-float">
              <span className="text-teal">●</span> Tecnología 3D
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Opportunity() {
  const stats = [
    { n: 15000, s: "+", l: "Sonrisas transformadas" },
    { n: 20, s: "+", l: "Años de experiencia" },
    { n: 98, s: "%", l: "Pacientes satisfechos" },
    { n: 500, s: "+", l: "Reseñas 5 estrellas" },
  ];
  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-teal">Oportunidad</span>
          <h2 className="mt-3 text-4xl sm:text-5xl lg:text-6xl text-navy max-w-3xl">Tu sonrisa influye más de lo que imaginas.</h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="mt-5 max-w-2xl text-muted-foreground text-lg">Una sonrisa segura abre puertas profesionales, sociales y emocionales. Recupera la versión más auténtica de ti.</p>
        </Reveal>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <Reveal key={s.l} delay={i * 100}>
              <div className="rounded-3xl glass-card p-7 shadow-card hover:shadow-glow hover:-translate-y-1 transition-all duration-500">
                <div className="text-5xl font-display font-black text-gradient leading-none">
                  <Counter to={s.n} suffix={s.s} />
                </div>
                <div className="mt-3 text-sm text-muted-foreground">{s.l}</div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-20 grid lg:grid-cols-3 gap-6">
          {[
            { i: Heart, t: "Más confianza", d: "Sonríe sin pensarlo dos veces, en cualquier ambiente." },
            { i: Sparkles, t: "Mejor autoestima", d: "Vuelve a verte al espejo con orgullo." },
            { i: Award, t: "Imagen profesional", d: "Una sonrisa segura proyecta autoridad y cercanía." },
          ].map((b, i) => (
            <Reveal key={b.t} delay={i * 100}>
              <div className="group rounded-3xl bg-ice p-8 hover:bg-white hover:shadow-glow transition-all duration-500">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand text-white shadow-soft"><b.i className="h-5 w-5" /></div>
                <h3 className="mt-6 text-xl text-navy">{b.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{b.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Problems() {
  const items = [
    { i: Smile, t: "Me incomoda sonreír en fotos" },
    { i: Activity, t: "Tengo dientes desalineados" },
    { i: Zap, t: "Aprieto los dientes al dormir" },
    { i: Sun, t: "Quiero una sonrisa más blanca" },
    { i: Layers, t: "No quiero usar brackets tradicionales" },
    { i: Baby, t: "Mi hijo necesita atención odontológica" },
  ];
  return (
    <section className="py-24 lg:py-32 bg-ice relative overflow-hidden">
      <div aria-hidden className="absolute -right-32 top-0 h-96 w-96 rounded-full bg-[color-mix(in_oklab,var(--teal)_15%,transparent)] blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal>
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-teal">Problemas</span>
          <h2 className="mt-3 text-4xl sm:text-5xl lg:text-6xl text-navy max-w-3xl">¿Te identificas con alguna de estas situaciones?</h2>
        </Reveal>
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((it, i) => (
            <Reveal key={it.t} delay={i * 80}>
              <div className="group h-full rounded-3xl bg-white p-7 shadow-card hover:shadow-glow hover:-translate-y-1 transition-all duration-500 border border-white">
                <div className="flex items-start gap-4">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-ice text-teal group-hover:bg-brand group-hover:text-white transition-colors">
                    <it.i className="h-5 w-5" />
                  </div>
                  <p className="text-navy font-semibold leading-snug">{it.t}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Treatments() {
  const list = [
    { t: "Alineadores Invisibles", d: "Endereza tu sonrisa de forma discreta, cómoda y removible.", img: invisibleAligners, i: Layers },
    { t: "Ortodoncia con Alineadores", d: "Tratamientos modernos sin brackets metálicos visibles.", img: heroSmile, i: Activity },
    { t: "Bruxismo", d: "Protege tus dientes del desgaste nocturno con férulas a medida.", img: techScanner, i: Shield },
    { t: "Blanqueamiento Dental", d: "Devuélvele luz a tu sonrisa, incluye profilaxis dental.", img: t1, i: Sun },
    { t: "Diseño de Sonrisa", d: "Rediseñamos cada detalle con armonía y proporción facial.", img: t3, i: Sparkles },
    { t: "Sellantes Dentales", d: "Protección preventiva contra caries para niños y adultos.", img: sellantes, i: Shield },
    { t: "Odontopediatría", d: "Atención cálida y especializada para los más pequeños.", img: pediatric, i: Baby },
    { t: "Cirugía Bucal", d: "Procedimientos quirúrgicos con tecnología y precisión.", img: clinicInterior, i: Scissors },
  ];
  return (
    <section id="tratamientos" className="py-24 lg:py-32 bg-white">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-teal">Tratamientos</span>
            <h2 className="mt-3 text-4xl sm:text-5xl lg:text-6xl text-navy">Tratamientos diseñados para <span className="text-gradient">tu sonrisa.</span></h2>
          </div>
        </Reveal>
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {list.map((c, i) => (
            <Reveal key={c.t} delay={(i % 4) * 80}>
              <div className="group h-full overflow-hidden rounded-3xl bg-white shadow-card hover:shadow-glow hover:-translate-y-1 transition-all duration-500 border border-ice flex flex-col">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={c.img} alt={c.t} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/40 to-transparent" />
                  <div className="absolute top-3 left-3 grid h-10 w-10 place-items-center rounded-xl glass-card text-teal"><c.i className="h-4 w-4" /></div>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-lg text-navy">{c.t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">{c.d}</p>
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal hover:gap-3 transition-all">
                    Consultar por WhatsApp <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  const items = [
    { i: Cpu, t: "Tecnología digital 3D", d: "Escáneres intraorales y planificación digital del tratamiento." },
    { i: Activity, t: "Diagnóstico preciso", d: "Cada plan se basa en datos clínicos exactos." },
    { i: Award, t: "Especialistas certificados", d: "Más de 20 años de experiencia clínica." },
    { i: Heart, t: "Atención personalizada", d: "Acompañamiento cercano en cada fase del tratamiento." },
    { i: Sparkles, t: "Resultados naturales", d: "Sonrisas armónicas que respetan tu rostro." },
    { i: Shield, t: "Tratamientos cómodos", d: "Procedimientos modernos, mínimamente invasivos." },
  ];
  return (
    <section className="py-24 lg:py-32 bg-ice relative overflow-hidden">
      <div aria-hidden className="absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-[color-mix(in_oklab,var(--navy)_12%,transparent)] blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-6 grid lg:grid-cols-[1fr_1.2fr] gap-14 items-center">
        <Reveal>
          <div className="relative">
            <img src={clinicInterior} alt="Consultorio premium" className="w-full rounded-[2.5rem] shadow-glow object-cover aspect-[4/5]" loading="lazy" />
            <div className="absolute -bottom-6 -right-6 glass-card rounded-2xl p-5 shadow-soft w-56 animate-float">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-brand text-white"><Star className="h-5 w-5 fill-white" /></div>
                <div>
                  <div className="text-2xl font-display font-extrabold text-navy leading-none">4.9★</div>
                  <div className="text-[11px] text-muted-foreground">+500 reseñas Google</div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
        <div>
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-teal">¿Por qué elegirnos?</span>
            <h2 className="mt-3 text-4xl sm:text-5xl lg:text-6xl text-navy">Excelencia clínica con <span className="text-gradient">visión humana.</span></h2>
          </Reveal>
          <div className="mt-10 grid sm:grid-cols-2 gap-5">
            {items.map((b, i) => (
              <Reveal key={b.t} delay={i * 80}>
                <div className="rounded-2xl bg-white p-5 shadow-card hover:shadow-glow transition-all duration-500">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-ice text-teal"><b.i className="h-5 w-5" /></div>
                  <h3 className="mt-4 text-base text-navy">{b.t}</h3>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{b.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function BeforeAfter() {
  const [pos, setPos] = useState(50);
  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-teal">Transformaciones</span>
            <h2 className="mt-3 text-4xl sm:text-5xl lg:text-6xl text-navy">Historias reales. <span className="text-gradient">Sonrisas reales.</span></h2>
            <p className="mt-5 text-muted-foreground text-lg">Desliza para ver el antes y después de un tratamiento de diseño de sonrisa.</p>
          </div>
        </Reveal>
        <Reveal delay={150}>
          <div className="mt-12 relative mx-auto aspect-[3/2] w-full max-w-4xl overflow-hidden rounded-[2rem] shadow-glow select-none">
            <img src={beforeAfter} alt="Antes y después" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
            <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
              <img src={beforeAfter} alt="" className="absolute inset-0 h-full w-full object-cover" style={{ width: `${100 / (pos / 100)}%`, maxWidth: 'none' }} />
              <div className="absolute inset-0 bg-navy/10" />
            </div>
            <div className="absolute top-4 left-4 rounded-full bg-navy/80 text-white text-xs px-3 py-1 backdrop-blur">Antes</div>
            <div className="absolute top-4 right-4 rounded-full bg-teal/90 text-white text-xs px-3 py-1 backdrop-blur">Después</div>
            <div className="absolute top-0 bottom-0 w-1 bg-white shadow-glow" style={{ left: `${pos}%`, transform: 'translateX(-50%)' }}>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 grid h-12 w-12 place-items-center rounded-full bg-white text-navy shadow-soft">
                <ArrowRight className="h-4 w-4 -scale-x-100" /><ArrowRight className="h-4 w-4" />
              </div>
            </div>
            <input
              type="range" min={0} max={100} value={pos}
              onChange={(e) => setPos(Number(e.target.value))}
              aria-label="Comparar antes y después"
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Testimonials() {
  const items = [
    { n: "María González", r: "Diseño de sonrisa", img: t1, q: "Cambió mi vida. Hoy sonrío sin pensarlo dos veces. Atención impecable del Dr. Sasson." },
    { n: "Carlos Méndez", r: "Alineadores invisibles", img: t2, q: "Nadie notó que estaba usando alineadores. En 9 meses tenía la sonrisa que siempre quise." },
    { n: "Laura Pérez", r: "Blanqueamiento", img: t3, q: "Tecnología impresionante y un equipo cálido. Volvería con los ojos cerrados." },
    { n: "Andrea Silva", r: "Ortodoncia", img: t1, q: "Profesionales, puntuales y con un consultorio de otro nivel. 100% recomendados." },
    { n: "Roberto Díaz", r: "Diseño de sonrisa", img: t2, q: "Resultado natural y elegante. La diferencia es notable y se siente premium." },
  ];
  return (
    <section id="resenas" className="py-24 lg:py-32 bg-ice overflow-hidden">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-teal">Reseñas</span>
              <h2 className="mt-3 text-4xl sm:text-5xl lg:text-6xl text-navy">Pacientes felices nos recomiendan.</h2>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex">{Array.from({length:5}).map((_,i)=><Star key={i} className="h-5 w-5 fill-teal text-teal"/>)}</div>
              <div className="text-sm text-muted-foreground"><b className="text-navy">+500</b> reseñas positivas</div>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="mt-14 relative">
        <div className="flex gap-6 w-max animate-marquee">
          {[...items, ...items].map((tt, i) => (
            <div key={i} className="w-[340px] sm:w-[400px] shrink-0 rounded-3xl bg-white p-7 shadow-card border border-white">
              <Quote className="h-7 w-7 text-teal/40" />
              <p className="mt-4 text-navy leading-relaxed">"{tt.q}"</p>
              <div className="mt-6 flex items-center gap-3">
                <img src={tt.img} alt={tt.n} width={48} height={48} className="h-12 w-12 rounded-full object-cover" loading="lazy" />
                <div>
                  <div className="text-sm font-semibold text-navy">{tt.n}</div>
                  <div className="text-xs text-muted-foreground">{tt.r}</div>
                </div>
                <div className="ml-auto flex">{Array.from({length:5}).map((_,j)=><Star key={j} className="h-3.5 w-3.5 fill-teal text-teal"/>)}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    { n: "01", t: "Evaluación inicial", d: "Conversamos sobre tus objetivos y revisamos tu salud bucal." },
    { n: "02", t: "Escaneo digital 3D", d: "Capturamos tu sonrisa con tecnología intraoral de precisión." },
    { n: "03", t: "Plan personalizado", d: "Diseñamos un tratamiento a tu medida con simulación visual." },
    { n: "04", t: "Tratamiento", d: "Ejecutamos el plan con seguimiento continuo y comodidad." },
    { n: "05", t: "Nueva sonrisa", d: "Disfruta tu nueva sonrisa con un plan de mantenimiento." },
  ];
  return (
    <section id="proceso" className="py-24 lg:py-32 bg-white">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-teal">Proceso</span>
            <h2 className="mt-3 text-4xl sm:text-5xl lg:text-6xl text-navy">Así transformamos <span className="text-gradient">tu sonrisa.</span></h2>
          </div>
        </Reveal>
        <div className="mt-16 relative">
          <div aria-hidden className="hidden lg:block absolute left-0 right-0 top-12 h-px bg-gradient-to-r from-transparent via-teal/50 to-transparent" />
          <div className="grid lg:grid-cols-5 gap-6">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 100}>
                <div className="relative rounded-3xl glass-card p-6 shadow-card hover:shadow-glow hover:-translate-y-1 transition-all duration-500">
                  <div className="grid h-10 w-10 place-items-center rounded-full bg-brand text-white text-xs font-bold shadow-soft">{s.n}</div>
                  <h3 className="mt-5 text-lg text-navy">{s.t}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Specialist() {
  return (
    <section id="especialista" className="py-24 lg:py-32 bg-ice relative overflow-hidden">
      <div aria-hidden className="absolute right-0 top-0 h-96 w-96 rounded-full bg-[color-mix(in_oklab,var(--teal)_15%,transparent)] blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-6 grid lg:grid-cols-[1fr_1.1fr] gap-14 items-center">
        <Reveal>
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img src={drAlineadores.url} alt="Dr. Moisés Sasson" className="rounded-3xl shadow-glow object-cover aspect-[3/4] w-full" loading="lazy" />
              <img src={drCertificados.url} alt="Certificaciones del Dr. Sasson" className="rounded-3xl shadow-glow object-cover aspect-[3/4] w-full mt-10" loading="lazy" />
            </div>
            <div className="absolute -left-4 -bottom-4 glass-card rounded-2xl p-4 shadow-soft animate-float">
              <div className="text-xs uppercase tracking-wider text-muted-foreground">Más de</div>
              <div className="text-3xl font-display font-extrabold text-gradient leading-none"><Counter to={20} suffix=" años" /></div>
              <div className="text-xs text-muted-foreground">de experiencia</div>
            </div>
          </div>
        </Reveal>
        <div>
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-teal">Conoce a tu especialista</span>
            <h2 className="mt-3 text-4xl sm:text-5xl lg:text-6xl text-navy">Dr. Moisés Sasson</h2>
            <p className="mt-3 text-lg text-teal font-semibold">Ortodoncista · +20 años de experiencia</p>
          </Reveal>
          <Reveal delay={150}>
            <p className="mt-6 text-muted-foreground leading-relaxed text-lg">
              Especialista en alineadores invisibles, ortodoncia moderna y diseño de sonrisa. Reconocido por una atención cercana, planes de tratamiento personalizados y resultados que respetan la armonía natural del rostro.
            </p>
          </Reveal>
          <div className="mt-8 grid sm:grid-cols-2 gap-4">
            {[
              "Ortodoncia con alineadores invisibles",
              "Diseño digital de sonrisa",
              "Especialista certificado",
              "Tecnología 3D de última generación",
            ].map((c, i) => (
              <Reveal key={c} delay={i * 80}>
                <div className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-card">
                  <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand text-white"><Check className="h-4 w-4" /></div>
                  <span className="text-sm text-navy font-medium">{c}</span>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={300}>
            <div className="mt-8"><WhatsAppButton>Agendar con el Dr. Sasson</WhatsAppButton></div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const qs = [
    { q: "¿Los alineadores invisibles duelen?", a: "Los alineadores son cómodos. Puedes sentir una ligera presión al cambiar de etapa, es señal de que están funcionando." },
    { q: "¿Cuánto dura el tratamiento?", a: "Depende de cada caso. En promedio entre 6 y 18 meses. En tu evaluación inicial te entregamos un plan personalizado." },
    { q: "¿Puedo pagar en cuotas?", a: "Sí, contamos con planes de financiamiento flexibles para que comiences cuando quieras." },
    { q: "¿Desde qué edad pueden usar alineadores?", a: "Existen alineadores diseñados para adolescentes y adultos. Evaluamos cada caso individualmente." },
    { q: "¿Qué incluye la evaluación?", a: "Diagnóstico clínico, revisión digital, asesoría personalizada y plan estimado de tratamiento." },
  ];
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-24 lg:py-32 bg-white">
      <div className="mx-auto max-w-3xl px-6">
        <Reveal>
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-teal">Preguntas frecuentes</span>
            <h2 className="mt-3 text-4xl sm:text-5xl text-navy">Resolvemos tus dudas.</h2>
          </div>
        </Reveal>
        <div className="mt-12 space-y-3">
          {qs.map((it, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={it.q} delay={i * 60}>
                <div className={`rounded-2xl border transition-all duration-300 ${isOpen ? "bg-ice border-teal/30 shadow-card" : "bg-white border-border"}`}>
                  <button onClick={() => setOpen(isOpen ? null : i)} className="w-full flex items-center justify-between gap-4 p-5 text-left">
                    <span className="font-semibold text-navy">{it.q}</span>
                    <ChevronDown className={`h-5 w-5 shrink-0 text-teal transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                  <div className={`grid transition-all duration-500 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                    <div className="overflow-hidden">
                      <p className="px-5 pb-5 text-muted-foreground leading-relaxed">{it.a}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="mx-auto max-w-6xl px-6">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-brand p-10 sm:p-16 text-white shadow-glow">
          <div aria-hidden className="absolute -top-20 -right-20 h-80 w-80 rounded-full bg-white/10 blur-3xl animate-float" />
          <div aria-hidden className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-white/10 blur-3xl animate-float-slow" />
          <div className="relative max-w-3xl">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur px-4 py-1.5 text-xs font-semibold tracking-wider uppercase">
                <Sparkles className="h-3.5 w-3.5" /> Acceso prioritario
              </span>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="mt-5 text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.05]">No pospongas más la sonrisa que mereces.</h2>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-5 text-white/80 text-lg max-w-xl">Agenda tu evaluación y descubre cuál es el tratamiento ideal para ti.</p>
            </Reveal>
            <Reveal delay={300}>
              <div className="mt-9 flex flex-wrap gap-3">
                <WhatsAppButton variant="white">Agendar por WhatsApp</WhatsAppButton>
              </div>
            </Reveal>
            <Reveal delay={400}>
              <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/80">
                <span className="flex items-center gap-2"><Check className="h-4 w-4" /> Sin compromiso</span>
                <span className="flex items-center gap-2"><Check className="h-4 w-4" /> Atención personalizada</span>
                <span className="flex items-center gap-2"><Check className="h-4 w-4" /> Cupos limitados</span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-navy text-white/85">
      <div className="mx-auto max-w-7xl px-6 py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-white/10"><Sparkles className="h-4 w-4" /></div>
            <div className="leading-tight">
              <div className="text-[11px] uppercase tracking-[0.18em] text-white/60">Bal Harbour</div>
              <div className="font-display font-extrabold text-white">Dental Center</div>
            </div>
          </div>
          <p className="mt-5 text-sm text-white/70 leading-relaxed">Centro odontológico premium en Ciudad de Panamá. Especialistas en alineadores invisibles, ortodoncia y diseño de sonrisa.</p>
          <div className="mt-5 flex gap-3">
            <a href="#" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-teal transition-colors"><Instagram className="h-4 w-4" /></a>
            <a href="#" aria-label="Facebook" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-teal transition-colors"><Facebook className="h-4 w-4" /></a>
            <a href={WHATSAPP_URL} aria-label="WhatsApp" className="grid h-10 w-10 place-items-center rounded-full bg-white/10 hover:bg-teal transition-colors"><MessageCircle className="h-4 w-4" /></a>
          </div>
        </div>
        <div>
          <h4 className="text-white font-display font-bold">Servicios</h4>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li>Alineadores Invisibles</li>
            <li>Ortodoncia</li>
            <li>Diseño de Sonrisa</li>
            <li>Blanqueamiento</li>
            <li>Odontopediatría</li>
            <li>Cirugía Bucal</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-display font-bold">Contacto</h4>
          <ul className="mt-4 space-y-3 text-sm text-white/70">
            <li className="flex items-start gap-3"><MapPin className="h-4 w-4 mt-0.5 text-teal shrink-0" /> Local M29, C.C. Bal Harbour, Vía Italia, Ciudad de Panamá</li>
            <li className="flex items-center gap-3"><Phone className="h-4 w-4 text-teal" /> +507 6614-0017</li>
            <li className="flex items-center gap-3"><MessageCircle className="h-4 w-4 text-teal" /> <a href={WHATSAPP_URL} className="hover:text-white">WhatsApp directo</a></li>
            <li className="flex items-start gap-3"><Clock className="h-4 w-4 mt-0.5 text-teal shrink-0" /> Lun–Vie 9:00–18:00 · Sáb 9:00–13:00</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-display font-bold">Ubicación</h4>
          <div className="mt-4 overflow-hidden rounded-2xl border border-white/10">
            <iframe
              title="Mapa Bal Harbour Dental Center"
              src="https://www.google.com/maps?q=Centro+Comercial+Bal+Harbour+Via+Italia+Panama&output=embed"
              className="w-full h-40"
              loading="lazy"
            />
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-6 text-xs text-white/50 flex flex-wrap items-center justify-between gap-3">
          <span>© {new Date().getFullYear()} Bal Harbour Dental Center. Todos los derechos reservados.</span>
          <span>Aviso legal · Política de privacidad</span>
        </div>
      </div>
    </footer>
  );
}

function LandingPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <Opportunity />
      <Problems />
      <Treatments />
      <Benefits />
      <BeforeAfter />
      <Testimonials />
      <Process />
      <Specialist />
      <FAQ />
      <FinalCTA />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
