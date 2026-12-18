import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Menu, X, MessageCircle, Info, Mail, BookOpen, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { generateWhatsAppLink } from "@/lib/types";
import { generateIncomingWhatsAppLink } from "@/lib/whatsappI18n";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useLang } from "@/hooks/useLang";
import logo from "@/assets/logo.jpg";

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [brasilOpen, setBrasilOpen] = useState(false);
  const [gruposOpen, setGruposOpen] = useState(false);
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
      <div className="container-editorial">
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
          <nav className="hidden lg:flex items-center gap-4 xl:gap-6">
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
                }`}
              >
                {item.href === "/hoteis-de-luxo" ? <span className="flex flex-col leading-tight"><span>Create Signature -</span><span>Hotéis de Luxo</span></span> : item.label}
              </Link>
            ))}

            {/* Brasil dropdown */}
            {lang === "pt" && (
              <div
                className="relative"
                onMouseEnter={() => setBrasilOpen(true)}
                onMouseLeave={() => setBrasilOpen(false)}
              >
                <button
                  className={`flex items-center gap-1 text-sm font-medium transition-colors hover:text-gold whitespace-nowrap ${
                    isScrolled ? "text-foreground" : "text-primary-foreground"
                  } ${
                    brasilSubItems.some((i) =>
                      location.pathname.startsWith(i.href)
                    )
                      ? "text-gold"
                      : ""
                  }`}
                >
                  <span>Brasil</span>
                  <ChevronDown size={14} />
                </button>
                <AnimatePresence>
                  {brasilOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-0 mt-2 py-2 px-3 rounded-lg bg-background/95 backdrop-blur-md shadow-lg border border-border min-w-[10rem]"
                    >
                      {brasilSubItems.map((item) => (
                        <Link
                          key={item.href}
                          to={item.href}
                          className={`block py-1.5 text-sm font-medium transition-colors hover:text-gold ${
                            location.pathname.startsWith(item.href)
                              ? "text-gold"
                              : "text-foreground"
                          }`}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            {/* Grupos dropdown */}
            {lang === "pt" && (
              <div
                className="relative"
                onMouseEnter={() => setGruposOpen(true)}
                onMouseLeave={() => setGruposOpen(false)}
              >
                <button
                  className={`flex items-center gap-1 text-sm font-medium transition-colors hover:text-gold whitespace-nowrap ${
                    isScrolled ? "text-foreground" : "text-primary-foreground"
                  } ${
                    gruposSubItems.some((i) =>
                      location.pathname.startsWith(i.href)
                    )
                      ? "text-gold"
                      : ""
                  }`}
                >
                  <span>Grupos</span>
                  <ChevronDown size={14} />
                </button>
                <AnimatePresence>
                  {gruposOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-0 mt-2 py-2 px-3 rounded-lg bg-background/95 backdrop-blur-md shadow-lg border border-border min-w-[10rem]"
                    >
                      {gruposSubItems.map((item) => (
                        <Link
                          key={item.href}
                          to={item.href}
                          className={`block py-1.5 text-sm font-medium transition-colors hover:text-gold ${
                            location.pathname.startsWith(item.href) || ("highlight" in item && item.highlight)
                              ? "text-gold"
                              : "text-foreground"
                          }`}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            {/* Cruzeiros fluviais — seção independente */}
            {lang === "pt" && (
              <Link
                to="/cruzeiros-fluviais"
                className={`text-sm font-medium transition-colors hover:text-gold whitespace-nowrap ${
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

            {/* Blog & Contato — same style as other primary links */}
            {lang === "pt" && (
              <>
                <Link
                  to="/livro-autoral"
                  className={`text-sm font-medium transition-colors hover:text-gold whitespace-nowrap ${
                    location.pathname.startsWith("/livro-autoral") || location.pathname.startsWith("/viagem")
                      ? "text-gold"
                      : isScrolled
                        ? "text-foreground"
                        : "text-primary-foreground"
                  }`}
                >
                  Livro Autoral
                </Link>
                <Link

                  to="/diario"
                  className={`text-sm font-medium transition-colors hover:text-gold whitespace-nowrap ${
                    isScrolled ? "text-foreground" : "text-primary-foreground"
                  } ${
                    location.pathname.startsWith("/diario") ? "text-gold" : ""
                  }`}
                >
                  Blog
                </Link>
                <Link
                  to="/depoimentos"
                  className={`text-sm font-medium transition-colors hover:text-gold whitespace-nowrap ${
                    isScrolled ? "text-foreground" : "text-primary-foreground"
                  } ${
                    location.pathname.startsWith("/depoimentos") ? "text-gold" : ""
                  }`}
                >
                  Nós viajamos!
                </Link>
                <Link
                  to="/contato"
                  className={`text-sm font-medium transition-colors hover:text-gold whitespace-nowrap ${
                    isScrolled ? "text-foreground" : "text-primary-foreground"
                  } ${
                    location.pathname.startsWith("/contato") ? "text-gold" : ""
                  }`}
                >
                  {t("nav.contato")}
                </Link>
              </>
            )}
          </nav>

          {/* CTA + Language */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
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
          <div className="lg:hidden flex items-center gap-2">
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
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-background border-t border-border max-h-[calc(100vh-6rem)] overflow-y-auto"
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
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
