import suppliersIcon from "@/assets/ferramentas/suppliers.webp";
import pricingIcon from "@/assets/ferramentas/pricing.webp";
import managementIcon from "@/assets/ferramentas/erp.webp";
import sophIcon from "@/assets/ferramentas/soph.webp";
import "./sales-catalog.css";

const tools = [
  {
    icon: suppliersIcon,
    title: "Central de Fornecedores",
    description: "Explore diferentes nichos, acesse contatos diretos e organize seus fornecedores favoritos.",
    tone: "navy",
  },
  {
    icon: pricingIcon,
    title: "Sistema de Precificação",
    description: "Calcule seus custos, defina preços de venda e proteja sua margem de lucro.",
    tone: "berry",
  },
  {
    icon: managementIcon,
    title: "Soph Gestão 2.0",
    description: "Organize seus produtos, vendas, estoque, clientes e financeiro.",
    tone: "champagne",
  },
  {
    icon: sophIcon,
    title: "Soph — Sua Sócia Digital",
    description: "Conte com inteligência artificial para esclarecer dúvidas, explorar estratégias e apoiar suas decisões.",
    tone: "navy",
  },
];

const PlatformToolsSection = () => (
  <section id="ferramentas" className="sales-catalog sales-tools" aria-labelledby="sales-tools-title">
    <div className="sales-catalog__container">
      <header className="sales-tools__intro">
        <p className="sales-catalog__eyebrow">MUITO ALÉM DOS FORNECEDORES</p>
        <h2 id="sales-tools-title">Você entra pelos fornecedores. E encontra <span className="sales-catalog__highlight">muito mais.</span></h2>
        <p>Além de encontrar fornecedores para revenda, você tem acesso a ferramentas para estruturar, organizar e desenvolver seu negócio.</p>
      </header>

      <div className="sales-tools__cards">
        {tools.map(({ icon, title, description, tone }) => (
          <article key={title} className="sales-tools__card" data-tone={tone}>
            <img src={icon} alt="" width={64} height={64} loading="lazy" decoding="async" />
            <div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </article>
        ))}
      </div>

      <p className="sales-tools__closing">Fornecedores para encontrar. <span className="sales-catalog__highlight">Ferramentas para crescer.</span></p>
    </div>
  </section>
);

export default PlatformToolsSection;
