import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, within } from "@testing-library/react";
import { BLACK_NOVEMBER } from "@/lib/black-november";
import PricingSection from "@/components/sections/PricingSection";
import BlackNovemberOffer from "@/components/sections/BlackNovemberOffer";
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

describe("Black November commercial rules", () => {
  it("sets the annual price to R$67", () => expect(BLACK_NOVEMBER.price).toBe(67));
  it("preserves the original annual price of R$97", () => expect(BLACK_NOVEMBER.originalPrice).toBe(97));
  it("saves R$30", () => expect(BLACK_NOVEMBER.originalPrice - BLACK_NOVEMBER.price).toBe(30));
  it("advertises approximately 31% discount", () => {
    expect(BLACK_NOVEMBER.discountPercent).toBe(31);
    expect(Math.round(BLACK_NOVEMBER.savings / BLACK_NOVEMBER.originalPrice * 100)).toBe(31);
  });
  it("provides 12 months of access", () => expect(BLACK_NOVEMBER.accessMonths).toBe(12));
  it("ends on 30 November 2026", () => expect(BLACK_NOVEMBER.validUntil).toBe("2026-11-30"));
  it("preserves the monthly checkout", () => {
    render(<PricingSection />);
    expect(screen.getByRole("link", { name: "QUERO O MENSAL" }).getAttribute("href")).toBe("https://pay.kiwify.com.br/gNROnVP");
  });
  it("preserves the existing annual checkout", () => {
    render(<PricingSection />);
    expect(screen.getByRole("link", { name: "QUERO O ANUAL" }).getAttribute("href")).toBe("https://pay.kiwify.com.br/cYf0nTs");
  });
  it("takes the Hero CTA to the plans", () => {
    render(<HeroSection />);
    expect(screen.getByRole("link", { name: "QUERO TER ACESSO AOS FORNECEDORES" })).toHaveAttribute("href", "#planos");
  });
  it("uses the official checkout in the standalone campaign offer", () => {
    render(<BlackNovemberOffer />);
    expect(screen.getByRole("link", { name: "GARANTIR MINHA VAGA" }).getAttribute("href")).toBe("https://pay.kiwify.com.br/cYf0nTs");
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
  expect(annual.getByText("83% de economia em comparação com 12 mensalidades")).toBeInTheDocument();
  expect(annual.getByText("Acesso completo à plataforma")).toBeInTheDocument();
  expect(monthly.getByText("Acesso completo à plataforma")).toBeInTheDocument();
  expect(screen.queryByText(/black friday|black november|r\$ 67|soph gestão|bolsas/i)).not.toBeInTheDocument();
});
