import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef, useState } from "react";

import suppliersIcon from "@/assets/pilares/fornecedores.png";
import pricingIcon from "@/assets/pilares/precificacao.png";
import managementIcon from "@/assets/pilares/gestao.png";
import sophIcon from "@/assets/pilares/soph.png";

import homeTablet from "@/assets/carrossel/04-home.webp";
import suppliersTablet from "@/assets/carrossel/01-central-fornecedores.webp";
import categoriesTablet from "@/assets/carrossel/03-categorias.webp";
import contactTablet from "@/assets/carrossel/02-detalhes-fornecedor.webp";
import "./sales-tour.css";

const pillars = [
  {
    number: "01",
    icon: suppliersIcon,
    title: "CENTRAL DE FORNECEDORES",
    description: "Mais de 320 fornecedores e importadoras organizados por categorias para facilitar sua pesquisa.",
    surface: "bg-[radial-gradient(circle_at_10%_0%,rgba(34,211,238,0.12),transparent_42%),linear-gradient(145deg,rgba(16,48,76,0.98),rgba(9,29,50,0.98))]",
    accent: "left-6 right-[38%]",
  },
  {
    number: "02",
    icon: pricingIcon,
    title: "PRECIFICAÇÃO",
    description: "Organize custos, margem e outros dados importantes para chegar a um preço de venda mais consciente.",
    surface: "bg-[radial-gradient(circle_at_90%_8%,rgba(56,189,248,0.08),transparent_40%),linear-gradient(155deg,rgba(10,33,57,0.98),rgba(14,43,68,0.96))]",
    accent: "left-[44%] right-6",
  },
  {
    number: "03",
    icon: managementIcon,
    title: "GESTÃO DO NEGÓCIO",
    description: "Recursos para acompanhar áreas como produtos, vendas, estoque, clientes, caixa e operação.",
    surface: "bg-[radial-gradient(circle_at_8%_92%,rgba(6,182,212,0.09),transparent_42%),linear-gradient(135deg,rgba(11,36,60,0.98),rgba(13,42,67,0.96))]",
    accent: "left-10 right-[34%]",
  },
  {
    number: "04",
    icon: sophIcon,
    title: "SOPH — SUA SÓCIA DIGITAL",
    description: "Uma camada de assistência criada para apoiar você ao longo da sua jornada dentro da plataforma.",
    surface: "bg-[radial-gradient(circle_at_92%_88%,rgba(34,211,238,0.08),transparent_40%),linear-gradient(145deg,rgba(14,43,68,0.96),rgba(8,29,50,0.98))]",
    accent: "left-[38%] right-10",
  },
];

const slides = [
  {
    label: "Home",
    identification: "MUITO ALÉM DOS FORNECEDORES",
    title: "Seu negócio começa com novas oportunidades.",
    description: "Conheça uma plataforma que reúne fornecedores, ferramentas de precificação, gestão, vendas e inteligência artificial para apoiar sua jornada empreendedora.",
    image: homeTablet,
    width: 1396,
    height: 2135,
  },
  {
    label: "Central de Fornecedores",
    identification: "CENTRAL DE FORNECEDORES",
    title: "Menos tempo procurando. Mais oportunidades para revender.",
    description: "Encontre importadoras da 25 de Março, acompanhe novidades e organize seus fornecedores favoritos em um só lugar.",
    image: suppliersTablet,
    width: 1442,
    height: 1690,
  },
  {
    label: "Categorias",
    identification: "DIVERSIDADE DE NICHOS",
    title: "Escolha seu nicho. Descubra novas possibilidades.",
    description: "Bolsas, semijoias, cosméticos, papelaria, eletrônicos, utilidades domésticas e muito mais. Explore os segmentos que combinam com seu negócio.",
    image: categoriesTablet,
    width: 1121,
    height: 2135,
  },
  {
    label: "Contato Direto",
    identification: "CONTATO DIRETO",
    title: "Encontrou seu fornecedor? Negocie diretamente com ele.",
    description: "Acesse WhatsApp, Instagram e localização das importadoras. Conheça seus produtos, tire dúvidas e negocie suas compras diretamente, sem intermediação da plataforma.",
    image: contactTablet,
    width: 1442,
    height: 2087,
  },
];

const sectionReveal = (reduced: boolean, delay = 0, distance = 6) => ({
  initial: reduced ? false : { opacity: 0.94, y: distance },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.24, delay: reduced ? 0 : delay, ease: [0.23, 1, 0.32, 1] as [number, number, number, number] },
});

export const BenefitsSection = () => {
  const [touchedPillar, setTouchedPillar] = useState<string | null>(null);
  const reduced = !!useReducedMotion();
  const reveal = (delay = 0, distance = 6) => sectionReveal(reduced, delay, distance);

  return (
    <section className="relative overflow-hidden bg-deep pb-16 pt-10 md:pb-24 md:pt-16">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[min(700px,92vw)] -translate-x-1/2 rounded-full bg-cyan-500/[0.035] blur-[150px]" />

      <div className="container relative z-10 mx-auto px-4">
        <motion.div {...reveal()} className="mx-auto mb-12 max-w-4xl text-center md:mb-14">
          <span className="mb-6 inline-block rounded-full bg-cyan-500/10 px-4 py-1.5 text-sm font-bold tracking-wide text-white">MUITO ALÉM DOS FORNECEDORES</span>
          <h2 className="mb-6 text-balance text-3xl font-extrabold tracking-tight text-white md:text-4xl lg:text-5xl">Você entra pelos fornecedores. E encontra <span className="gradient-text">muito mais.</span></h2>
          <p className="mx-auto max-w-3xl text-pretty text-base leading-relaxed text-white sm:text-lg">Além da Central de Fornecedores, o EmpreendaJá reúne ferramentas para ajudar você a precificar, organizar e administrar seu negócio — com a Soph como camada de assistência dentro da plataforma.</p>
        </motion.div>

        <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-2">
          {pillars.map((pillar, index) => (
            <article
              key={pillar.title}
              data-touch-active={touchedPillar === pillar.title || undefined}
              onPointerDown={(event) => {
                if (!reduced && event.pointerType === "touch") setTouchedPillar(pillar.title);
              }}
              onPointerUp={() => setTouchedPillar(null)}
              onPointerCancel={() => setTouchedPillar(null)}
              onLostPointerCapture={() => setTouchedPillar(null)}
              className={`sales-benefit group relative flex min-h-[144px] items-start gap-4 overflow-hidden rounded-2xl border p-5 shadow-[0_14px_38px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.04)] sm:gap-5 sm:p-6 ${index === 0 ? "border-cyan-200/[0.24]" : "border-cyan-200/[0.13]"} ${pillar.surface}`}
            >
              <div aria-hidden="true" className={`pointer-events-none absolute top-0 h-px bg-gradient-to-r from-transparent via-cyan-200/65 to-transparent opacity-70 ${pillar.accent}`} />
              <div className="relative flex h-14 w-14 shrink-0 items-center justify-center sm:h-16 sm:w-16">
                <div className="sales-benefit-icon grid h-full w-full place-items-center">
                  <img src={pillar.icon} alt="" loading="lazy" className="h-full w-full object-contain" />
                </div>
              </div>
              <div className="min-w-0 pt-0.5">
                <div className="mb-2 flex items-center gap-2"><span className="text-[10px] font-extrabold tracking-[0.18em] text-cyan-300/75">{pillar.number}</span><span aria-hidden="true" className="h-px w-6 bg-cyan-300/20" /></div>
                <h3 className="text-sm font-extrabold uppercase leading-snug tracking-[0.1em] text-white sm:text-base">{pillar.title}</h3>
                <p className="mt-2 text-pretty text-sm leading-relaxed text-white sm:text-base">{pillar.description}</p>
              </div>
            </article>
          ))}
        </div>

        <motion.p {...reveal(0.06)} className="mx-auto mt-12 max-w-3xl text-balance text-center text-base font-bold leading-relaxed text-white sm:text-lg"><span className="text-cyan-300">Fornecedores</span> para encontrar. Ferramentas para administrar. Soph para acompanhar.</motion.p>
      </div>
    </section>
  );
};

const ModulesSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const activeSlide = slides[activeIndex];

  const paginate = (step: number) => {
    setActiveIndex((current) => (current + step + slides.length) % slides.length);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const step = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
    if (!step) return;

    event.preventDefault();
    const next = (activeIndex + step + slides.length) % slides.length;
    setActiveIndex(next);
    if (tabs.current?.contains(event.target as Node)) {
      tabs.current.querySelectorAll("button")[next]?.focus();
    }
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;

    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;
    if (Math.abs(deltaX) > 55 && Math.abs(deltaX) > Math.abs(deltaY)) {
      paginate(deltaX < 0 ? 1 : -1);
    }
  };

  const renderControls = (desktop: boolean) => (
    <div className={`sales-tour__controls sales-tour__controls--${desktop ? "desktop" : "mobile"}`}>
      <button type="button" className="sales-tour__arrow sales-tour__arrow--previous" onClick={() => paginate(-1)} aria-label="Slide anterior">
        <ArrowLeft size={20} aria-hidden="true" />
      </button>
      <div className="sales-tour__progress" role="group" aria-label="Indicadores dos slides">
        {slides.map((slide, index) => (
          <button key={slide.label} type="button" onClick={() => setActiveIndex(index)} aria-label={`Ir para ${slide.label}`} aria-current={activeIndex === index ? "true" : undefined}>
            <span aria-hidden="true" />
          </button>
        ))}
      </div>
      {desktop && (
        <span className="sales-tour__count" aria-hidden="true">
          <strong>{String(activeIndex + 1).padStart(2, "0")}</strong>/{String(slides.length).padStart(2, "0")}
        </span>
      )}
      <button type="button" className="sales-tour__arrow sales-tour__arrow--next" onClick={() => paginate(1)} aria-label="Próximo slide">
        <ArrowRight size={20} aria-hidden="true" />
      </button>
    </div>
  );

  return (
    <section id="ecossistema" className="sales-tour" aria-labelledby="sales-tour-title">
      <div className="sales-tour__container">
        <header className="sales-tour__intro">
          <p className="sales-tour__identification">CONHEÇA A PLATAFORMA POR DENTRO</p>
          <h2 id="sales-tour-title">Muito mais que uma <span>lista de fornecedores</span>.</h2>
          <p>Descubra uma plataforma completa, intuitiva e organizada para facilitar suas compras e impulsionar seu negócio.</p>
        </header>

        <div
          className="sales-tour__carousel"
          role="region"
          aria-roledescription="carrossel"
          aria-label="Tour da plataforma EmpreendaJá"
          tabIndex={0}
          onKeyDown={handleKeyDown}
        >
          <div className="sales-tour__tabs" ref={tabs} role="group" aria-label="Etapas do tour">
            {slides.map((slide, index) => (
              <button key={slide.label} type="button" aria-current={activeIndex === index ? "true" : undefined} onClick={() => setActiveIndex(index)}>
                {slide.label}
              </button>
            ))}
          </div>

          <div
            className="sales-tour__stage"
            onTouchStart={(event) => {
              const touch = event.touches[0];
              touchStart.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
            }}
            onTouchCancel={() => { touchStart.current = null; }}
            onTouchEnd={handleTouchEnd}
          >
            <div className="sales-tour__mockup">
              <img
                key={activeSlide.image}
                src={activeSlide.image}
                alt={`Tablet com a tela de ${activeSlide.label}`}
                width={activeSlide.width}
                height={activeSlide.height}
                loading="lazy"
                {...(activeIndex === 0 ? { fetchpriority: "high" } : {})}
                decoding="async"
                draggable={false}
              />
            </div>

            {renderControls(false)}

            <div className="sales-tour__copy-stack">
              {slides.map((slide, index) => (
                <article key={slide.label} className="sales-tour__copy" aria-hidden={index !== activeIndex} data-active={index === activeIndex}>
                  <div className="sales-tour__copy-meta">
                    <p className="sales-tour__identification">{slide.identification}</p>
                    <span className="sales-tour__count sales-tour__count--mobile" aria-hidden="true">
                      <strong>{String(index + 1).padStart(2, "0")}</strong>/{String(slides.length).padStart(2, "0")}
                    </span>
                  </div>
                  <h3>{slide.title}</h3>
                  <p>{slide.description}</p>
                </article>
              ))}
            </div>
          </div>

          {renderControls(true)}

          <p className="sr-only" aria-live="polite">Slide {activeIndex + 1} de {slides.length}: {activeSlide.label}</p>
        </div>

        <div className="sales-tour__conversion">
          <h3>Seu próximo fornecedor pode estar aqui.</h3>
          <a className="sales-hero__cta sales-press" href="#planos">
            QUERO TER ACESSO AOS FORNECEDORES <ArrowRight size={20} aria-hidden="true" />
          </a>
          <p>Diversos nichos · Acesso online · 7 dias de garantia</p>
        </div>
      </div>
    </section>
  );
};

export default ModulesSection;
