import "./sales-reassurance.css";

const GuaranteeSection = () => (
  <section id="garantia" className="sales-guarantee" aria-labelledby="sales-guarantee-title">
    <div className="sales-guarantee__card">
      <div className="sales-guarantee__badge" aria-hidden="true">
        <span>7</span>
        <span>DIAS</span>
      </div>
      <div>
        <p className="sales-reassurance__eyebrow">COMPRE COM TRANQUILIDADE</p>
        <h2 className="sales-reassurance__title" id="sales-guarantee-title">
          7 dias de garantia. <span>Sua confiança vem primeiro.</span>
        </h2>
        <p className="sales-reassurance__description">
          Conheça a plataforma e explore todas as ferramentas. Se decidir não continuar, solicite seu reembolso dentro de 7 dias após a compra.
        </p>
      </div>
    </div>
  </section>
);

export default GuaranteeSection;
