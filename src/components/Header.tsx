import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Menu, X, MessageCircle } from "lucide-react";
import { generateWhatsAppLink } from "@/lib/types";
import { generateIncomingWhatsAppLink } from "@/lib/whatsappI18n";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { NavDropdown } from "@/components/NavDropdown";
import { useLang } from "@/hooks/useLang";
import logo from "@/assets/logo.jpg";

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { t } = useTranslation();
  const lang = useLang();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Primary horizontal nav (travel products)
  const primaryNavItems =
    lang === "pt"
      ? [
          { label: t("nav.sobre"), href: "/sobre" },
          { label: t("nav.destinos"), href: "/destinos" },
          { label: "Create Signature - Hotéis de Luxo", href: "/hoteis-de-luxo", highlight: true },
          { label: "Roteiros pelo Brasil", href: "/roteiros-brasil", highlight: true },
          { label: t("nav.experiencias"), href: "/experiencias" },
        ]
      : [
          { label: t("nav.incoming"), href: `/${lang}/incoming` },
          { label: "Crie seu grupo", href: `/${lang}/crie-seu-grupo` },
          { label: t("nav.destinos"), href: "/brasil" },
          { label: t("nav.sobre"), href: "/sobre" },
        ];

  const brasilSubItems =
    lang === "pt"
      ? [
          { label: "Brasil Vivo", href: "/brasil-vivo" },
          { label: "Brasil Aventura", href: "/brasil-aventura" },
          { label: "Guias do Brasil", href: "/guias-brasil" },
        ]
      : [
          { label: "Brasil Vivo", href: `/${lang}/brasil-vivo` },
          { label: "Brasil Aventura", href: `/${lang}/brasil-aventura` },
          { label: "Brazil Guides", href: `/${lang}/brazil-guides` },
        ];


  const gruposSubItems =
    lang === "pt"
      ? [
          { label: "Create Signature — Grupos de Luxo", href: "/create-signature" },
          { label: "Grupos com guia desde o Brasil", href: "/embarque-com-a-create" },
          { label: "Japão · Cerejeiras 2027", href: "/japao-cerejeiras-2027", highlight: true },
          { label: "Grupos com guia local", href: "/grupos-guia-local" },
          { label: "Crie seu grupo", href: "/crie-seu-grupo" },
        ]
      : [];

  // Em português a barra só cabe inteira em telas largas: abaixo de 2xl, "Sobre" e
  // "Cruzeiros fluviais" vão para o menu "Mais"; abaixo de xl, tudo vai para o menu móvel.
  const isPt = lang === "pt";
  const maisSubItems = [
    { label: t("nav.sobre"), href: "/sobre", className: "2xl:hidden" },
    { label: "Cruzeiros fluviais", href: "/cruzeiros-fluviais", className: "2xl:hidden" },
    { label: "Livro Autoral", href: "/livro-autoral" },
    { label: "Blog", href: "/diario" },
    { label: "Nós viajamos!", href: "/depoimentos" },
    { label: t("nav.contato"), href: "/contato" },
  ];

  const allNavItems =
    lang === "pt"
      ? [
          ...primaryNavItems,
          ...brasilSubItems,
          ...gruposSubItems,
          { label: "Cruzeiros fluviais", href: "/cruzeiros-fluviais" },
          { label: "Livro Autoral", href: "/livro-autoral" },
          { label: "Blog", href: "/diario" },
          { label: "Nós viajamos!", href: "/depoimentos" },
          { label: t("nav.contato"), href: "/contato" },
        ]
      : [...primaryNavItems, ...brasilSubItems];


  const whatsappLink =
    lang === "pt"
      ? generateWhatsAppLink({ type: "Geral" })
      : generateIncomingWhatsAppLink({ lang });

  const ctaLabel = t("cta.create_itinerary");

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className={`container-editorial ${isPt ? "2xl:max-w-[100rem]" : ""}`}>
        <div className="flex items-center justify-between h-24 gap-4">
          {/* Left area: Logo + Secondary vertical nav */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to={lang === "pt" ? "/" : `/${lang}/incoming`}
              className="flex items-center"
              aria-label="Create Travel"
            >
              <img
                src={logo}
                alt="Create Travel — balão"
                className="h-20 md:h-24 w-auto object-contain transition-all"
              />
            </Link>

            {/* Secondary nav removed — Sobre, Diário and Contato moved to primary horizontal nav */}
            {}
          </div>

          {/* Desktop Primary Navigation */}
          <nav className={`hidden items-center ${isPt ? "xl:flex gap-4 2xl:gap-6" : "lg:flex gap-4 xl:gap-6"}`}>
            {primaryNavItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`text-sm font-medium transition-colors whitespace-nowrap ${item.href === "/hoteis-de-luxo" ? "shrink-0 hover:bg-gold/10" : "hover:text-gold"} ${
                  "highlight" in item && item.highlight ? "rounded-full border border-gold px-3 py-1 font-semibold" : ""
                } ${
                  isScrolled ? "text-foreground" : "text-primary-foreground"
                } ${
                  item.href !== "/hoteis-de-luxo" && location.pathname.startsWith(item.href) ? "text-gold" : ""
                } ${isPt && item.href === "/sobre" ? "hidden 2xl:block" : ""}`}
              >
                {item.href === "/hoteis-de-luxo" ? <span className="flex flex-col leading-tight"><span>Create Signature -</span><span>Hotéis de Luxo</span></span> : item.label}
              </Link>
            ))}

            {isPt && <NavDropdown label="Brasil" items={brasilSubItems} isScrolled={isScrolled} />}
            {isPt && <NavDropdown label="Grupos" items={gruposSubItems} isScrolled={isScrolled} />}

            {/* Cruzeiros fluviais — seção independente */}
            {lang === "pt" && (
              <Link
                to="/cruzeiros-fluviais"
                className={`hidden 2xl:block text-sm font-medium transition-colors hover:text-gold whitespace-nowrap ${
                  isScrolled ? "text-foreground" : "text-primary-foreground"
                } ${
                  location.pathname.startsWith("/cruzeiros-fluviais")
                    ? "text-gold"
                    : ""
                }`}
              >
                Cruzeiros fluviais
              </Link>
            )}

            {isPt && <NavDropdown label="Mais" items={maisSubItems} isScrolled={isScrolled} align="right" />}
          </nav>

          {/* CTA + Language */}
          <div className={`hidden items-center gap-4 shrink-0 ${isPt ? "xl:flex" : "lg:flex"}`}>
            <LanguageSwitcher variant={isScrolled ? "light" : "dark"} />
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-accent flex items-center gap-2 text-sm px-4 py-2.5"
            >
              <MessageCircle size={16} />
              <span>{ctaLabel}</span>
            </a>
          </div>

          {/* Mobile actions */}
          <div className={`flex items-center gap-2 ${isPt ? "xl:hidden" : "lg:hidden"}`}>
            <LanguageSwitcher variant={isScrolled ? "light" : "dark"} />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 transition-colors ${
                isScrolled ? "text-foreground" : "text-primary-foreground"
              }`}
              aria-label={
                isOpen ? t("nav.menu_close") : t("nav.menu_open")
              }
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}

        {isOpen && (
          <div
            className={`animate-in fade-in slide-in-from-top-2 duration-200 ${isPt ? "xl:hidden" : "lg:hidden"} bg-background border-t border-border max-h-[calc(100vh-6rem)] overflow-y-auto`}
          >
            <nav className="container-editorial py-6 flex flex-col gap-4">
              {allNavItems.map((item) => {
                const isDepoimentos = item.href === "/depoimentos" || item.href === "/roteiros-brasil" || ("highlight" in item && item.highlight);
                return (
                  <Link
                    key={item.href}
                    to={item.href}
                    className={`text-base font-medium py-2 transition-colors ${item.href === "/hoteis-de-luxo" ? "hover:bg-gold/10" : "hover:text-gold"} ${
                      item.href === "/hoteis-de-luxo"
                        ? "inline-flex items-center rounded-full border border-gold px-4 text-foreground"
                        : isDepoimentos
                        ? "inline-flex items-center gap-2 rounded-lg border border-gold/50 bg-gold/10 px-4 text-gold"
                        : location.pathname.startsWith(item.href)
                          ? "text-gold"
                          : "text-foreground"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent mt-4 justify-center"
              >
                <MessageCircle size={18} />
                <span>{ctaLabel}</span>
              </a>
            </nav>
          </div>
        )}

    </header>
  );
};
