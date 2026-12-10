import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef, useState } from "react";

import homeTablet from "@/assets/carrossel/04-home.webp";
import suppliersTablet from "@/assets/carrossel/01-central-fornecedores.webp";
import categoriesTablet from "@/assets/carrossel/03-categorias.webp";
import contactTablet from "@/assets/carrossel/02-detalhes-fornecedor.webp";
import "./sales-tour.css";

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
