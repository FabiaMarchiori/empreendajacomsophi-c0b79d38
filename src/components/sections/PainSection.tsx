import searchIcon from "@/assets/dificuldades/lupa.webp";
import coinsIcon from "@/assets/dificuldades/moedas.webp";
import shieldIcon from "@/assets/dificuldades/escudo.webp";
import locationIcon from "@/assets/dificuldades/localizacao.webp";
import "./sales-pain.css";

const pains = [
  {
    icon: coinsIcon,
    title: "Preços pouco competitivos",
    description: "Compra sempre dos mesmos fornecedores e tem dificuldade para encontrar melhores condições de revenda.",
    surface: "satin",
  },
  {
    icon: searchIcon,
    title: "Horas de pesquisa",
    description: "Perde tempo pesquisando no Instagram e no Google sem encontrar os fornecedores que procura.",
    surface: "berry",
  },
  {
    icon: shieldIcon,
    title: "Medo de cair em golpes",
    description: "Tem receio de comprar de fornecedores desconhecidos e acabar perdendo dinheiro.",
    surface: "champagne",
  },
  {
    icon: locationIcon,
    title: "Distância da 25 de Março",
    description: "Gostaria de conhecer as importadoras da região, mas não pode viajar até São Paulo para pesquisar pessoalmente.",
    surface: "satin",
  },
];

const PainSection = () => (
  <section id="dificuldades" className="sales-pain" aria-labelledby="sales-pain-title">
    <div className="sales-pain__container">
      <header className="sales-pain__intro">
        <p className="sales-pain__eyebrow">VOCÊ SE IDENTIFICA?</p>
        <h2 id="sales-pain-title">
          Encontrar bons fornecedores <span className="sales-pain__highlight">não precisa ser tão complicado</span>.
        </h2>
        <p>Se você já vende ou sonha em começar a revender, provavelmente já enfrentou alguma dessas situações.</p>
      </header>

      <div className="sales-pain__cards">
        {pains.map(({ icon, title, description, surface }) => (
          <article key={title} className="sales-pain__card" data-surface={surface}>
            <img className="sales-pain__icon" src={icon} alt="" width={144} height={144} loading="lazy" decoding="async" />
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
