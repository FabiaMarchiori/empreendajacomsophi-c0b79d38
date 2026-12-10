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

it("shows the regular offer and the same platform access in both plans", () => {
  render(<PricingSection />);
  const annual = within(screen.getByRole("article", { name: "Plano Anual" }));
  const monthly = within(screen.getByRole("article", { name: "Plano Mensal" }));
  expect(annual.getByText("R$ 97,00")).toBeInTheDocument();
  expect(monthly.getByText("R$ 47,00")).toBeInTheDocument();
  expect(annual.getByText("Em até 12x no cartão")).toBeInTheDocument();
  expect(annual.getByText("Aproximadamente 83% de economia à vista em comparação com 12 mensalidades.")).toBeInTheDocument();
  expect(annual.getByText("Acesso completo à plataforma.")).toBeInTheDocument();
  expect(monthly.getByText("Acesso completo à plataforma.")).toBeInTheDocument();
  expect(annual.getByText("Renovação anual.")).toBeInTheDocument();
  expect(monthly.getByText("Renovação mensal.")).toBeInTheDocument();
  expect(screen.getByText("Por apenas R$ 50 a mais que uma mensalidade, tenha acesso durante um ano inteiro, pagando à vista.")).toBeInTheDocument();
  const benefits = within(screen.getByRole("region", { name: "Benefícios dos dois planos" }));
  expect(benefits.getAllByRole("listitem")).toHaveLength(10);
  expect(screen.queryByText(/black friday|black november|r\$ 67|bolsas/i)).not.toBeInTheDocument();
});
