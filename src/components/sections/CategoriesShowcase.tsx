import { ArrowRight } from "lucide-react";
import categoriesImage from "@/assets/vitrine/categorias.png";
import { supplierCatalog } from "@/lib/supplier-catalog";
import "./sales-catalog.css";

const CategoriesShowcase = () => (
  <section id="vitrine-de-categorias" className="sales-catalog sales-showcase" aria-labelledby="sales-showcase-title">
    <div className="sales-catalog__container sales-showcase__layout">
      <header className="sales-showcase__intro">
        <p className="sales-catalog__eyebrow">UMA PLATAFORMA EM CONSTANTE EVOLUÇÃO</p>
        <h2 id="sales-showcase-title">
          <span>Mais fornecedores.</span>{" "}
          <span>Mais nichos.</span>{" "}
          <span className="sales-catalog__highlight">Mais oportunidades.</span>
        </h2>
      </header>

      <ul className="sales-showcase__stats">
        <li><strong>{supplierCatalog.suppliers}</strong><span>Fornecedores no catálogo</span></li>
        <li><strong>{supplierCatalog.niches}</strong><span>Nichos de produtos</span></li>
      </ul>

      <img
        className="sales-showcase__image"
        src={categoriesImage}
        alt="Vitrine com os 15 nichos da plataforma, incluindo acessórios, papelaria, eletrônicos, beleza e utilidades domésticas"
        width={1122}
        height={1402}
        loading="lazy"
        decoding="async"
      />

      <div className="sales-showcase__details">
        <div>
          <h3>Fornecedores validados</h3>
          <p>Verificados individualmente pela nossa equipe.</p>
        </div>
        <div>
          <h3>Atualizações mensais</h3>
          <p>Novos fornecedores. Novas oportunidades.</p>
        </div>
      </div>

      <div className="sales-showcase__action">
        <a className="sales-hero__cta sales-press" href="#planos">
          QUERO TER ACESSO AOS FORNECEDORES <ArrowRight size={20} aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
);

export default CategoriesShowcase;
