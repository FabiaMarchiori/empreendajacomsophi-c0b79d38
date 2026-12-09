import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const WHATSAPP_LINK = "https://wa.me/5511983348749?text=Pagina%20de%20vendas";

const links = [
  { href: "#inicio", label: "Início", id: "inicio" },
  { href: "#ecossistema", label: "Plataforma", id: "ecossistema" },
  { href: "#planos", label: "Planos", id: "planos" },
];

const Navbar = () => {
  const [active, setActive] = useState("inicio");
  const [isOpen, setIsOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.id))
      .filter((element): element is HTMLElement => element instanceof HTMLElement);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { threshold: [0.25, 0.5], rootMargin: `-${headerRef.current?.offsetHeight ?? 72}px 0px -45% 0px` },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        if (menuButton.current?.offsetParent) menuButton.current.focus();
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  const scrollToTop = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setIsOpen(false);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    window.history.replaceState(null, "", window.location.pathname + window.location.search);
  };

  const closeMenu = () => setIsOpen(false);

  return (
    <header ref={headerRef} className="sales-header">
      <nav aria-label="Navegação principal">
        <div className="sales-header__bar">
          <a href="/" onClick={scrollToTop} className="sales-header__brand">
            <img src="/images/logo-empreendaja-soph.webp" alt="EmpreendaJá com Soph" width={480} height={201} />
          </a>

          <div className="hidden items-center gap-6 md:flex lg:gap-8">
            {links.map((link) => (
              <a key={link.id} href={link.href} aria-current={active === link.id ? "location" : undefined}>
                {link.label}
              </a>
            ))}
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer">Suporte</a>
          </div>

          <button
            ref={menuButton}
            type="button"
            aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsOpen((open) => !open)}
            className="sales-header__toggle inline-flex md:hidden"
          >
            {isOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>

        <div id="mobile-navigation" hidden={!isOpen} className="sales-header__mobile-menu md:hidden">
          {links.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={link.id === "inicio" ? scrollToTop : closeMenu}
              aria-current={active === link.id ? "location" : undefined}
            >
              {link.label}
            </a>
          ))}
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" onClick={closeMenu}>Suporte</a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
