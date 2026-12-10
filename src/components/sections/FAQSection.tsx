import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { supplierCatalog } from "@/lib/supplier-catalog";
import "./sales-reassurance.css";

const WHATSAPP_LINK = "https://wa.me/5511983348749?text=Pagina%20de%20vendas";

const faqs = [
  {
    q: "Qual a diferença entre o plano mensal e o anual?",
    a: "Os dois planos oferecem acesso completo à plataforma, incluindo fornecedores, Soph Gestão 2.0, Sistema de Precificação e Soph IA. A diferença está no valor e no período da assinatura.",
  },
  {
    q: "Como recebo meu acesso?",
    a: "Após a confirmação do pagamento, você recebe as orientações para acessar a plataforma.",
  },
  {
    q: "Os fornecedores são confiáveis e atualizados?",
    a: `Os ${supplierCatalog.suppliers} fornecedores do catálogo são verificados individualmente pela nossa equipe. Todos os meses adicionamos novos fornecedores. Recomendamos conferir as condições comerciais antes de comprar.`,
  },
  {
    q: "Posso utilizar a plataforma mesmo começando do zero?",
    a: "Sim! Além dos fornecedores, você encontra ferramentas e orientações sobre MEI, marca, identidade visual, precificação, gestão e vendas.",
  },
  {
    q: "Como funciona a garantia de 7 dias?",
    a: "Você pode conhecer a plataforma e solicitar o reembolso dentro de 7 dias após a compra, caso decida não continuar.",
  },
  {
    q: "Posso cancelar minha assinatura?",
    a: "Sim. Você pode cancelar a renovação da assinatura. O cancelamento da renovação não equivale a um pedido de reembolso.",
  },
  {
    q: "Como entro em contato com o suporte?",
    a: (
      <>
        Nossa equipe está disponível para ajudar pelo{" "}
        <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">WhatsApp</a>.
      </>
    ),
  },
];

const FAQSection = () => (
  <section id="faq" className="sales-faq" aria-labelledby="sales-faq-title">
    <header className="sales-faq__intro">
      <p className="sales-reassurance__eyebrow">ESTAMOS AQUI PARA AJUDAR</p>
      <h2 className="sales-reassurance__title" id="sales-faq-title">Ficou alguma dúvida?</h2>
      <p className="sales-reassurance__description">Confira as perguntas mais frequentes.</p>
    </header>

    <Accordion type="single" collapsible className="sales-faq__list">
      {faqs.map(({ q, a }) => (
        <AccordionItem key={q} value={q} className="sales-faq__item">
          <AccordionTrigger className="sales-faq__question">
            <span>{q}</span>
          </AccordionTrigger>
          <AccordionContent className="sales-faq__answer">{a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  </section>
);

export default FAQSection;
