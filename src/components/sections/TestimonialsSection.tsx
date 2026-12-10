import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Quote } from "lucide-react";

import {
  type CarouselApi,
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import "./sales-testimonials.css";

const testimonials = [
  { name: "Alik Nunes", text: "O material é excelente! Extremamente organizado e com a relação dos melhores fornecedores. Amei demais! O atendimento também é excelente." },
  { name: "Elen Camargo", text: "Não é golpe. Recebi a lista dos fornecedores e quando fui pessoalmente ao Brás, eles me ajudaram muito. Me deram dicas de compras e me orientaram. Indico o trabalho deles." },
  { name: "Érica Oliveira", text: "Estou enlouquecendo! Muita coisa linda e barata. Essa lista é uma mina de ouro pra quem revende!" },
  { name: "Papelaria Office", text: "Pode confiar. Você compra a lista, arquivo ela, e quando postam algo você pergunta o nome do fornecedor, consulta sua lista e entra em contato. Já comprei com 2 fornecedores e recebi tudo direitinho." },
  { name: "Andréa Lopes", text: "Já consegui minha lista. Obrigada! Dinheiro bem gasto. Demais a lista de vocês!" },
  { name: "Joseane", text: "Gente, pode comprar das lojas que estão na lista, é super confiável. Atenciosos, às vezes demoram para responder devido à demanda, mas vem tudo certinho. Com certeza comprarei mais. Fiz compras de Make e Acessórios." },
];

const TestimonialsSection = () => {
  const reduced = useReducedMotion();
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);
  const carouselRegionRef = useRef<HTMLDivElement>(null);
  const pauseReasonsRef = useRef(new Set<string>());
  const resumeAfterRef = useRef(0);

  const pause = useCallback((reason: string) => {
    pauseReasonsRef.current.add(reason);
  }, []);

  const resume = useCallback((reason: string, delay = 900) => {
    pauseReasonsRef.current.delete(reason);
    resumeAfterRef.current = performance.now() + delay;
  }, []);

  useEffect(() => {
    if (!api) return;

    const updatePosition = () => {
      setCurrent(api.selectedScrollSnap());
      setCount(api.scrollSnapList().length);
    };

    updatePosition();
    api.on("select", updatePosition);
    api.on("reInit", updatePosition);

    return () => {
      api.off("select", updatePosition);
      api.off("reInit", updatePosition);
    };
  }, [api]);

  useEffect(() => {
    if (!api || reduced) return;

    const root = carouselRegionRef.current;
    if (!root) return;

    const handlePointerDown = () => pause("drag");
    const handlePointerUp = () => resume("drag", 2200);
    const handleVisibility = () => {
      if (document.hidden) pause("document");
      else resume("document", 700);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) resume("viewport", 700);
        else pause("viewport");
      },
      { threshold: 0.12 },
    );

    observer.observe(root);
    handleVisibility();
    api.on("pointerDown", handlePointerDown);
    api.on("pointerUp", handlePointerUp);
    document.addEventListener("visibilitychange", handleVisibility);

    const timer = window.setInterval(() => {
      if (pauseReasonsRef.current.size === 0 && performance.now() >= resumeAfterRef.current) {
        api.scrollNext();
      }
    }, 8000);

    return () => {
      window.clearInterval(timer);
      observer.disconnect();
      api.off("pointerDown", handlePointerDown);
      api.off("pointerUp", handlePointerUp);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [api, pause, reduced, resume]);

  return (
    <section id="depoimentos" className="sales-testimonials" aria-labelledby="sales-testimonials-title">
      <div className="sales-testimonials__container">
        <motion.header
          initial={reduced ? false : { opacity: 0.94, y: 6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: reduced ? 0.01 : 0.24, ease: "easeOut" }}
          className="sales-testimonials__intro"
        >
          <p className="sales-testimonials__eyebrow">QUEM JÁ FAZ PARTE</p>
          <h2 id="sales-testimonials-title">Experiências reais de quem já faz parte da nossa plataforma.</h2>
          <p>Conheça a experiência de quem já utiliza nossa Plataforma de Fornecedores.</p>
        </motion.header>

        <motion.div
          ref={carouselRegionRef}
          initial={reduced ? false : { opacity: 0.94, y: 5 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduced ? 0.01 : 0.24, ease: "easeOut" }}
          onMouseEnter={() => pause("hover")}
          onMouseLeave={() => resume("hover", 900)}
          onFocusCapture={() => pause("focus")}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) resume("focus", 1600);
          }}
          onTouchStart={() => pause("touch")}
          onTouchCancel={() => resume("touch", 2400)}
          onTouchEnd={() => resume("touch", 2400)}
        >
          <Carousel
            setApi={setApi}
            opts={{ align: "start", loop: true, duration: 20, breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } } }}
            aria-label="Depoimentos de clientes"
          >
            <CarouselContent className="items-stretch">
              {testimonials.map((testimonial, index) => (
                <CarouselItem
                  key={testimonial.name}
                  aria-label={`${index + 1} de ${testimonials.length}`}
                  className="basis-full md:basis-1/2"
                >
                  <article className="sales-testimonials__card" data-tone={index % 2 === 0 ? "satin" : "berry"}>
                    <Quote aria-hidden="true" className="sales-testimonials__quote" size={25} strokeWidth={1.6} />
                    <blockquote><p>{testimonial.text}</p></blockquote>
                    <footer>{testimonial.name}</footer>
                  </article>
                </CarouselItem>
              ))}
            </CarouselContent>

            <div className="sales-testimonials__controls">
              <CarouselPrevious type="button" aria-label="Ver depoimentos anteriores" className="sales-testimonials__arrow static h-11 w-11 translate-y-0" />
              <div role="group" className="sales-testimonials__progress" aria-label={`Depoimento ${current + 1} de ${count}`}>
                {Array.from({ length: count }).map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={(event) => {
                      pause("control");
                      api?.scrollTo(index, !!reduced || event.detail === 0);
                      resume("control", 2600);
                    }}
                    aria-label={`Ir para o depoimento ${index + 1}`}
                    aria-current={index === current ? "true" : undefined}
                  >
                    <span aria-hidden="true" />
                  </button>
                ))}
              </div>
              <CarouselNext type="button" aria-label="Ver próximos depoimentos" className="sales-testimonials__arrow static h-11 w-11 translate-y-0" />
            </div>
          </Carousel>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
