import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import PricingSection from "@/components/sections/PricingSection";
import HeroSection from "@/components/sections/HeroSection";
import FinalCTASection from "@/components/sections/FinalCTASection";

vi.mock("framer-motion", async () => {
  const React = await import("react");
  return {
    useReducedMotion: () => true,
    motion: new Proxy({}, {
      get: (_, tag: string) => ({ initial, animate, whileInView, viewport, transition, ...props }: Record<string, unknown>) =>
        React.createElement(tag, props),
    }),
  };
});
afterEach(cleanup);

describe("Planos e assinaturas", () => {
  it("preserves the monthly checkout", () => {
    render(<PricingSection />);
    expect(screen.getByRole("link", { name: "QUERO O MENSAL" }).getAttribute("href")).toBe("https://pay.kiwify.com.br/gNROnVP");
  });
  it("uses the new annual checkout", () => {
    render(<PricingSection />);
    expect(screen.getByRole("link", { name: "QUERO O ANUAL" }).getAttribute("href")).toBe("https://pay.kiwify.com.br/Rpczk2Q");
  });
  it("takes the Hero CTA to the plans", () => {
    render(<HeroSection />);
    expect(screen.getByRole("link", { name: "QUERO TER ACESSO AOS FORNECEDORES" })).toHaveAttribute("href", "#planos");
  });
  it("takes the final CTA to the plans", () => {
    render(<FinalCTASection />);
    expect(screen.getByRole("link", { name: "QUERO TER ACESSO AOS FORNECEDORES" }).getAttribute("href")).toBe("#planos");
  });
});

it("shows the regular offer and lists all benefits in each plan", () => {
  render(<PricingSection />);
  const annual = within(screen.getByRole("article", { name: "Plano Anual" }));
  const monthly = within(screen.getByRole("article", { name: "Plano Mensal" }));
  expect(annual.getByText("R$ 97,00")).toBeInTheDocument();
  expect(monthly.getByText("R$ 47,00")).toBeInTheDocument();
  expect(annual.getByText("12x").parentElement).toHaveTextContent("Em até 12x no cartão");
  expect(annual.getByText("83% DE ECONOMIA").parentElement).toHaveTextContent("83% DE ECONOMIA à vista, em comparação com 12 mensalidades.");
  expect(annual.getByText("R$ 467").parentElement).toHaveTextContent("Economia de R$ 467");
  expect(annual.getByText(/Renovação anual/)).toBeInTheDocument();
  expect(monthly.getByText(/Renovação mensal/)).toBeInTheDocument();
  const expectedBenefits = [
    "417 fornecedores.",
    "15 nichos de produtos.",
    "Novos fornecedores todos os meses.",
    "Contato direto com fornecedores.",
    "Sistema de Precificação.",
    "Soph Gestão 2.0.",
    "Soph — Sua Sócia Digital.",
    "Estruture seu Negócio.",
    "Vendas e Presença Digital.",
    "Suporte.",
    "7 dias de garantia.",
  ];
  for (const plan of [annual, monthly]) {
    const list = within(plan.getByRole("list", { name: "Benefícios do plano" }));
    expect(list.getAllByRole("listitem").map(item => item.textContent)).toEqual(expectedBenefits);
  }
  expect(screen.queryByText("Benefícios dos dois planos")).not.toBeInTheDocument();
  expect(screen.queryByText(/black friday|black november|r\$ 67|bolsas/i)).not.toBeInTheDocument();
});
