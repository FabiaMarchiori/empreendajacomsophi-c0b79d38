import type { PointerEvent } from "react";
import { ArrowRight, Check, LockKeyhole, MessageCircle } from "lucide-react";
import { supplierCatalog } from "@/lib/supplier-catalog";
import "./sales-plans.css";

const monthly = { price: 47, checkout: "https://pay.kiwify.com.br/gNROnVP" };
const annual = { price: 97, checkout: "https://pay.kiwify.com.br/Rpczk2Q" };
const whatsapp = "https://wa.me/5511983348749?text=Pagina%20de%20vendas";
const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const twelveMonthlyPayments = monthly.price * 12;
const savings = twelveMonthlyPayments - annual.price;
const savingsPercent = Math.round(savings / twelveMonthlyPayments * 100);
const wholeCurrency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 0,
});
const benefits = [
  { highlight: supplierCatalog.suppliers, detail: " fornecedores." },
  { highlight: supplierCatalog.niches, detail: " nichos de produtos." },
  { detail: "Novos fornecedores todos os meses." },
  { detail: "Contato direto com fornecedores." },
  { highlight: "Sistema de Precificação", detail: "." },
  { highlight: "Soph Gestão 2.0", detail: "." },
  { highlight: "Soph — Sua Sócia Digital", detail: "." },
  { highlight: "Estruture seu Negócio", detail: "." },
  { highlight: "Vendas e Presença Digital", detail: "." },
  { detail: "Suporte." },
  { highlight: "7 dias", detail: " de garantia." },
];

const PlanBenefits = () => (
  <ul className="sales-plans__features" aria-label="Benefícios do plano">
    {benefits.map(({ highlight, detail }) => (
      <li key={`${highlight ?? ""}${detail}`}>
        <Check size={17} aria-hidden="true" />
        <span>{highlight && <strong>{highlight}</strong>}{detail}</span>
      </li>
    ))}
  </ul>
);

const clearTouchFeedback = (event: PointerEvent<HTMLAnchorElement>) => {
  event.currentTarget.removeAttribute("data-touch-active");
};

const touchFeedback = {
  onPointerDown: (event: PointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType === "touch" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      event.currentTarget.setAttribute("data-touch-active", "");
    }
  },
  onPointerUp: clearTouchFeedback,
  onPointerCancel: clearTouchFeedback,
  onLostPointerCapture: clearTouchFeedback,
};

const PricingSection = () => (
  <section id="planos" className="sales-plans" aria-labelledby="sales-plans-title">
    <div className="sales-plans__container">
      <header className="sales-plans__intro">
        <p className="sales-plans__eyebrow">INVISTA NO SEU NEGÓCIO</p>
        <h2 id="sales-plans-title">
          Grandes oportunidades. <span>Um pequeno investimento.</span>
        </h2>
        <p className="sales-plans__description">Escolha seu plano e tenha acesso completo à nossa plataforma.</p>
      </header>

      <div className="sales-plans__cards">
        <article className="sales-plans__card sales-plans__card--annual" aria-labelledby="sales-plan-annual">
          <p className="sales-plans__badge">MELHOR CUSTO-BENEFÍCIO</p>
          <h3 id="sales-plan-annual">Plano Anual</h3>
          <p className="sales-plans__price">{currency.format(annual.price)}</p>
          <p className="sales-plans__period">Por ano à vista · Renovação anual</p>
          <p className="sales-plans__installments">Em até <strong>12x</strong> no cartão</p>

          <PlanBenefits />

          <div className="sales-plans__savings">
            <p><strong>{savingsPercent}% DE ECONOMIA</strong> à vista, em comparação com 12 mensalidades.</p>
            <p>Economia de <strong>{wholeCurrency.format(savings)}</strong></p>
          </div>

          <a
            {...touchFeedback}
            className="sales-hero__cta sales-plans__button sales-press"
            href={annual.checkout}
            target="_blank"
            rel="noopener noreferrer"
          >
            QUERO O ANUAL <ArrowRight size={20} aria-hidden="true" />
          </a>
        </article>

        <article className="sales-plans__card sales-plans__card--monthly" aria-labelledby="sales-plan-monthly">
          <h3 id="sales-plan-monthly">Plano Mensal</h3>
          <p className="sales-plans__price">{currency.format(monthly.price)}</p>
          <p className="sales-plans__period">Por mês · Renovação mensal</p>

          <PlanBenefits />

          <a
            {...touchFeedback}
            className="sales-plans__button sales-plans__button--secondary sales-press"
            href={monthly.checkout}
            target="_blank"
            rel="noopener noreferrer"
          >
            QUERO O MENSAL
          </a>
        </article>
      </div>

      <p className="sales-plans__assurance">
        <LockKeyhole size={17} aria-hidden="true" /> Pagamento seguro
      </p>

      <a className="sales-plans__support" href={whatsapp} target="_blank" rel="noopener noreferrer">
        <MessageCircle size={18} aria-hidden="true" /> Tem dúvidas? Fale no WhatsApp
      </a>
    </div>
  </section>
);

export default PricingSection;
