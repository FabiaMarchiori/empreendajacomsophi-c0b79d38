import type { PointerEvent } from "react";
import { ArrowRight, Check, LockKeyhole, MessageCircle, ShieldCheck } from "lucide-react";
import { supplierCatalog } from "@/lib/supplier-catalog";
import "./sales-plans.css";

const monthly = { price: 47, checkout: "https://pay.kiwify.com.br/gNROnVP" };
const annual = { price: 97, checkout: "https://pay.kiwify.com.br/Rpczk2Q" };
const whatsapp = "https://wa.me/5511983348749?text=Pagina%20de%20vendas";
const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const savings = Math.round(100 * (1 - annual.price / (12 * monthly.price)));
const difference = annual.price - monthly.price;
const completeAccess = "Acesso completo à plataforma.";
const sharedBenefits = [
  `${supplierCatalog.suppliers} fornecedores.`,
  `${supplierCatalog.niches} nichos de produtos.`,
  "Atualizações mensais.",
  "Contato direto com fornecedores.",
  "Sistema de Precificação.",
  "Soph Gestão 2.0.",
  "Soph — Sua Sócia Digital.",
  "Estruture seu Negócio.",
  "Vendas e Presença Digital.",
  "Suporte.",
];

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
          <p className="sales-plans__period">Por ano à vista</p>
          <p className="sales-plans__installments">Em até 12x no cartão</p>

          <ul className="sales-plans__features">
            <li><Check size={17} aria-hidden="true" /> {completeAccess}</li>
            <li><Check size={17} aria-hidden="true" /> Renovação anual.</li>
            <li><Check size={17} aria-hidden="true" /> Aproximadamente {savings}% de economia à vista em comparação com 12 mensalidades.</li>
          </ul>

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
          <p className="sales-plans__period">Por mês</p>

          <ul className="sales-plans__features">
            <li><Check size={17} aria-hidden="true" /> {completeAccess}</li>
            <li><Check size={17} aria-hidden="true" /> Renovação mensal.</li>
          </ul>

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

      <p className="sales-plans__highlight">
        Por apenas R$ {difference} a mais que uma mensalidade, tenha acesso durante um ano inteiro, pagando à vista.
      </p>
      <ul className="sales-plans__assurance">
        <li><ShieldCheck size={18} aria-hidden="true" /> 7 dias de garantia</li>
        <li><LockKeyhole size={17} aria-hidden="true" /> Pagamento seguro</li>
      </ul>

      <section className="sales-plans__benefits" aria-labelledby="sales-plans-benefits-title">
        <h3 id="sales-plans-benefits-title">Benefícios dos dois planos</h3>
        <ul className="sales-plans__features">
          {sharedBenefits.map(benefit => (
            <li key={benefit}><Check size={17} aria-hidden="true" /> {benefit}</li>
          ))}
        </ul>
      </section>

      <a className="sales-plans__support" href={whatsapp} target="_blank" rel="noopener noreferrer">
        <MessageCircle size={18} aria-hidden="true" /> Tem dúvidas? Fale no WhatsApp
      </a>
    </div>
  </section>
);

export default PricingSection;
