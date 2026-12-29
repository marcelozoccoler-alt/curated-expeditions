import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown } from "lucide-react";

export interface NavDropdownItem {
  label: string;
  href: string;
  highlight?: boolean;
  /** Classe extra, p. ex. para esconder o item quando ele já aparece na barra. */
  className?: string;
}

interface Props {
  label: string;
  items: NavDropdownItem[];
  isScrolled: boolean;
  align?: "left" | "right";
}

/** Submenu do cabeçalho: abre ao passar o mouse, tocar ou usar o teclado. */
export const NavDropdown = ({ label, items, isScrolled, align = "left" }: Props) => {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const active = items.some((i) => pathname.startsWith(i.href));

  useEffect(() => setOpen(false), [pathname]);

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className={`flex items-center gap-1 text-sm font-medium transition-colors hover:text-gold whitespace-nowrap ${
          active ? "text-gold" : isScrolled ? "text-foreground" : "text-primary-foreground"
        }`}
      >
        <span>{label}</span>
        <ChevronDown size={14} />
      </button>

      {open && (
        <div className={`absolute top-full pt-2 ${align === "right" ? "right-0" : "left-0"}`}>
          <div className="animate-in fade-in slide-in-from-top-1 duration-150 py-2 px-3 rounded-lg bg-background/95 backdrop-blur-md shadow-lg border border-border min-w-[10rem]">
            {items.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`block py-1.5 text-sm font-medium transition-colors hover:text-gold whitespace-nowrap ${
                  pathname.startsWith(item.href) || item.highlight ? "text-gold" : "text-foreground"
                } ${item.className ?? ""}`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
