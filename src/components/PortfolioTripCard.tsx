import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { formatBRL, tripIntro, type PortfolioBlock, type PortfolioTrip } from "@/lib/brasilPortfolio";

const Block = ({ b }: { b: PortfolioBlock }) => {
  if ("th" in b)
    return (
      <div className="my-3 overflow-x-auto rounded border border-border">
        <table className="w-full min-w-[520px] text-sm">
          <thead className="bg-muted text-left">
            <tr>{b.th.map((h, i) => <th key={i} className="px-3 py-2 font-semibold">{h}</th>)}</tr>
          </thead>
          <tbody>
            {b.rows.map((r, i) => (
              <tr key={i} className="border-t border-border">
                {r.map((c, j) => <td key={j} className="px-3 py-2 align-top">{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  if ("li" in b)
    return (
      <ul className="my-2 list-disc space-y-1.5 pl-5">
        {b.li.map((l, i) => (
          <li key={i}>{l.k && <strong className="text-foreground">{l.k}{l.t ? ": " : ""}</strong>}{l.t}</li>
        ))}
      </ul>
    );
  if ("h" in b) return <h6 className="mt-4 font-serif text-base text-foreground">{b.h}</h6>;
  return <p className="my-2">{b.k && <strong className="text-foreground">{b.k}: </strong>}{b.t}</p>;
};

export const PortfolioTripCard = ({ trip }: { trip: PortfolioTrip }) => {
  const [open, setOpen] = useState(false);
  const intro = tripIntro(trip);
  const stay = trip.facts.find((f) => /hosped|hotel|pousada|lodge/i.test(f.k))?.v;
  return (
    <article className="min-w-0 rounded-lg border border-border bg-card shadow-sm">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-muted/40"
      >
        <span className="min-w-0 flex-1">
          <h4 className="font-serif text-base leading-snug text-foreground sm:text-lg">{trip.title}</h4>
          {stay && <span className="mt-0.5 block text-xs text-muted-foreground line-clamp-2">{stay}</span>}
        </span>
        <span className="shrink-0 text-right">
          {trip.from ? (
            <>
              <span className="block text-[10px] font-semibold uppercase tracking-wide text-emerald">a partir de</span>
              <strong className="font-serif text-lg text-navy">{formatBRL(trip.from)}</strong>
            </>
          ) : (
            <span className="block text-xs font-semibold text-navy">Consulte</span>
          )}
        </span>
        <ChevronDown size={18} className={"shrink-0 text-muted-foreground transition " + (open ? "rotate-180" : "")} />
      </button>
      {/* Conteúdo sempre no HTML (oculto) para Google e IAs lerem o roteiro completo */}
      <div hidden={!open} className="border-t border-border px-4 pb-4 pt-3 text-sm leading-relaxed text-muted-foreground">
        <dl className="grid gap-1.5">
          {trip.facts.map((f, i) => (
            <div key={i} className="flex gap-2">
              <dt className="shrink-0 pt-0.5 text-[11px] font-semibold uppercase tracking-wide text-emerald">{f.k}</dt>
              <dd className="min-w-0">{f.v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-foreground">
          {trip.from ? (
            <>a partir de <strong className="font-serif text-xl text-navy">{formatBRL(trip.from)}</strong> por pessoa</>
          ) : (
            <strong className="font-serif text-navy">Valores: consulte nossa equipe</strong>
          )}
        </p>
        {intro && <p className="mt-3">{intro}</p>}
        {trip.secs.map((s, i) => (
          <section key={i} className="mt-3">
            {s.h && <h5 className="font-serif text-lg text-foreground">{s.h}</h5>}
            {s.b.map((b, j) => <Block key={j} b={b} />)}
          </section>
        ))}
        <p className="mt-4 italic">
          Orçamento personalizado, reservas, forma de pagamento e outras informações: consulte nossa equipe.
        </p>
        <WhatsAppButton params={{ type: "Roteiro", name: trip.title }} label="Consultar nossa equipe" className="mt-3" />
      </div>
    </article>
  );
};
