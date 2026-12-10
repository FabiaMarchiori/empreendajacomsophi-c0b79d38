import suppliersMockup from "@/assets/carrossel/01-central-fornecedores.webp";
import searchIcon from "@/assets/dificuldades/lupa.webp";
import coinsIcon from "@/assets/dificuldades/moedas.webp";
import shieldIcon from "@/assets/dificuldades/escudo.webp";
import locationIcon from "@/assets/dificuldades/localizacao.webp";
import "./sales-pain.css";

const pains = [
  {
    icon: searchIcon,
    title: "Horas de pesquisa",
    description: "Você perde tempo procurando fornecedores e ainda termina sem confiança para decidir.",
    surface: "satin",
  },
  {
    icon: coinsIcon,
    title: "Preço pouco competitivo",
    description: "Sem acesso a boas opções, fica mais difícil comprar melhor e manter uma margem saudável.",
    surface: "berry",
  },
  {
    icon: shieldIcon,
    title: "Medo de cair em golpe",
    description: "Comprar de fornecedores desconhecidos gera insegurança e receio de prejuízo.",
    surface: "berry",
  },
  {
    icon: locationIcon,
    title: "Decisão difícil",
    description: "Mesmo encontrando opções, comparar, filtrar e escolher a melhor ainda é cansativo.",
    surface: "champagne",
  },
];

const PainSection = () => (
  <section id="dificuldades" className="sales-pain" aria-labelledby="sales-pain-title">
    <div className="sales-pain__container">
      <img
        className="sales-pain__mockup"
        src={suppliersMockup}
        alt="Tablet com a tela da Central de Fornecedores"
        width={1442}
        height={1690}
        loading="lazy"
        decoding="async"
      />

      <header className="sales-pain__intro">
        <p className="sales-pain__eyebrow">VOCÊ SE IDENTIFICA?</p>
        <h2 id="sales-pain-title">
          Encontrar bons fornecedores <span className="sales-pain__highlight">não precisa ser a parte mais difícil</span> do seu negócio.
        </h2>
        <p>Para quem vende ou quer começar a vender, encontrar boas opções, comparar fornecedores e decidir onde comprar nem sempre é simples. A plataforma foi criada para tornar esse processo mais prático, seguro e rápido.</p>
      </header>

      <div className="sales-pain__cards">
        {pains.map(({ icon, title, description, surface }) => (
          <article key={title} className="sales-pain__card" data-surface={surface}>
            <div className="sales-pain__icon" aria-hidden="true">
              <img src={icon} alt="" width={144} height={144} loading="lazy" decoding="async" />
            </div>
            <div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </article>
        ))}
      </div>

      <p className="sales-pain__closing">
        Foi para facilitar essa jornada que criamos a <strong className="sales-pain__highlight">Plataforma de Fornecedores</strong>.
      </p>
    </div>
  </section>
);

export default PainSection;
