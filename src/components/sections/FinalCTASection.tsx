import { ArrowRight, MessageCircle, ShieldCheck } from "lucide-react";

const WHATSAPP_LINK = "https://wa.me/5511983348749?text=Pagina%20de%20vendas";

const FinalCTASection = () => (
  <section id="cta-final" className="sales-final" aria-labelledby="sales-final-title">
    <div className="sales-final__content">
      <p className="sales-final__eyebrow">DÊ O PRÓXIMO PASSO</p>
      <h2 id="sales-final-title">
        Seu próximo fornecedor. <span>Sua próxima oportunidade.</span>
      </h2>
      <p className="sales-final__description">
        Encontre fornecedores, descubra novos nichos e tenha ferramentas para desenvolver seu negócio.
      </p>

      <div className="sales-final__actions">
        <a className="sales-hero__cta sales-press" href="#planos">
          QUERO TER ACESSO AOS FORNECEDORES
          <ArrowRight size={20} aria-hidden="true" />
        </a>
        <a
          className="sales-final__support"
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle size={18} aria-hidden="true" />
          Tirar dúvidas no WhatsApp
        </a>
      </div>
      <p className="sales-final__guarantee">
        <ShieldCheck size={17} aria-hidden="true" />
        7 dias de garantia
      </p>
    </div>
  </section>
);

export default FinalCTASection;
