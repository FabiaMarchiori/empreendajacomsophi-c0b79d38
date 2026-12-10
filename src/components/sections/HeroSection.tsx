import { ArrowRight, Check } from "lucide-react";

const benefits = ["Diversos nichos", "Acesso online", "7 dias de garantia"];

const HeroSection = () => (
  <section id="inicio" className="sales-hero" aria-labelledby="sales-hero-title">
    <div className="sales-hero__layout">
      <div className="sales-hero__copy">
        <p className="sales-hero__eyebrow">PLATAFORMA DE FORNECEDORES</p>
        <h1 id="sales-hero-title">
          Os fornecedores da <span>25 de Março</span> na palma da sua mão.
        </h1>
        <p className="sales-hero__description">
          Descubra fornecedores, importadoras e oportunidades de revenda sem precisar sair de casa.
          Tudo em uma plataforma criada para quem quer empreender.
        </p>
      </div>

      <picture className="sales-hero__art">
        <source
          media="(min-width: 900px)"
          srcSet="/images/hero-plataforma-oficial.webp"
          width={1920}
          height={819}
        />
        <img
          className="sales-hero__image"
          src="/images/hero-plataforma-oficial.webp"
          alt="Home da plataforma no smartphone, Categorias no notebook e Papelaria Fofa no tablet"
          width={1920}
          height={819}
        />
      </picture>

      <div className="sales-hero__actions">
        <a className="sales-hero__cta sales-press" href="#planos">
          QUERO TER ACESSO AOS FORNECEDORES
          <ArrowRight size={20} aria-hidden="true" />
        </a>
        <ul className="sales-hero__benefits">
          {benefits.map((benefit) => (
            <li key={benefit}>
              <Check size={15} aria-hidden="true" />
              {benefit}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default HeroSection;
