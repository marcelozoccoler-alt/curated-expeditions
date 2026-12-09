import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ChevronDown, Search } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SEO } from "@/components/SEO";
import { PortfolioTripCard } from "@/components/PortfolioTripCard";
import heroAsset from "@/assets/itineraries/anavilhanas/anavilhanas-hero.jpg.asset.json";
import {
  portfolioPhotoUrl, placeOf, placePath,
  BRASIL_PORTFOLIO, DURATION_BUCKETS, allTrips, normalize, tripSearchText,
  type PortfolioDestino, type PortfolioSub,
} from "@/lib/brasilPortfolio";
import { CONTACT } from "@/lib/types";

const TOTAL = allTrips().length;

const SubSection = ({ sub, trips }: { sub: PortfolioSub; trips: PortfolioSub["trips"] }) => (
  <div className="mt-10 first:mt-4">
    <h3 className="font-serif text-2xl text-navy">
      {placeOf(sub) ? <Link to={placePath(placeOf(sub)!.slug)} className="hover:underline">{sub.name}</Link> : sub.name}
    </h3>
    {portfolioPhotoUrl(sub.photo) && (
      <img src={portfolioPhotoUrl(sub.photo)!} alt={sub.photoAlt || sub.name} loading="lazy" decoding="async"
        className="mt-4 h-52 w-full max-w-5xl rounded-lg object-cover sm:h-72" />
    )}
    {sub.lugar.length > 0 && (
      <div className="mt-3 max-w-3xl rounded-lg bg-muted/60 p-5">
        <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">O lugar</h4>
        {sub.lugar.map((p, i) => <p key={i} className="mt-2 leading-relaxed text-foreground/85">{p}</p>)}
        {placeOf(sub) && (
          <Link to={placePath(placeOf(sub)!.slug)} className="mt-3 inline-block text-sm font-semibold text-emerald hover:underline">
            Ver a página de {sub.name}
          </Link>
        )}
      </div>
    )}
    <div className="mt-5 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {trips.map((t, i) => <PortfolioTripCard key={t.title + i} trip={t} />)}
    </div>
  </div>
);

const DestinoBlock = ({ d }: { d: PortfolioDestino }) => {
  const [open, setOpen] = useState(false);
  const count = d.subs.reduce((n, s) => n + s.trips.length, 0);
  return (
    <div className="border-t border-border">
      <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 py-4 text-left">
        <span className="font-serif text-xl text-foreground">{d.name}</span>
        <span className="flex shrink-0 items-center gap-2 text-sm text-muted-foreground">
          {count} {count === 1 ? "roteiro" : "roteiros"}
          <ChevronDown size={18} className={open ? "rotate-180 transition" : "transition"} />
        </span>
      </button>
      {open && <div className="pb-8">{d.subs.map((s) => <SubSection key={s.name} sub={s} trips={s.trips} />)}</div>}
    </div>
  );
};

const RoteirosBrasil = () => {
  const [sp, setSp] = useSearchParams();
  const regiao = sp.get("regiao") ?? "";
  const destino = sp.get("destino") ?? "";
  const sub = sp.get("sub") ?? "";
  const dur = sp.get("duracao") ?? "";
  const q = sp.get("q") ?? "";
  const set = (k: string, v: string, reset: string[] = []) => {
    const n = new URLSearchParams(sp);
    v ? n.set(k, v) : n.delete(k);
    reset.forEach((r) => n.delete(r));
    setSp(n, { replace: true });
  };

  const regions = BRASIL_PORTFOLIO.filter((r) => !regiao || r.name === regiao);
  const destinos = regions.flatMap((r) => r.destinos);
  const subs = destinos.filter((d) => !destino || d.name === destino).flatMap((d) => d.subs);
  const filtering = !!(regiao || destino || sub || dur || q);

  const results = useMemo(() => {
    const nq = normalize(q.trim());
    const bucket = DURATION_BUCKETS.find((b) => b.id === dur);
    const out: { key: string; sub: PortfolioSub; trips: PortfolioSub["trips"] }[] = [];
    for (const r of BRASIL_PORTFOLIO) {
      if (regiao && r.name !== regiao) continue;
      for (const d of r.destinos) {
        if (destino && d.name !== destino) continue;
        for (const s of d.subs) {
          if (sub && s.name !== sub) continue;
          const trips = s.trips.filter((t) =>
            (!bucket || bucket.test(t.days)) && (!nq || tripSearchText(t, r.name, d.name, s.name).includes(nq)));
          if (trips.length) out.push({ key: `${d.name}|${s.name}`, sub: s, trips });
        }
      }
    }
    return out;
  }, [regiao, destino, sub, dur, q]);
  const found = results.reduce((n, r) => n + r.trips.length, 0);

  const jsonLd = [
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CONTACT.domain}/` },
        { "@type": "ListItem", position: 2, name: "Brasil", item: `${CONTACT.domain}/brasil` },
        { "@type": "ListItem", position: 3, name: "Roteiros pelo Brasil", item: `${CONTACT.domain}/roteiros-brasil` },
      ],
    },
    {
      "@context": "https://schema.org", "@type": "ItemList",
      name: "Roteiros de natureza pelo Brasil — Create Travel",
      numberOfItems: TOTAL,
      itemListElement: BRASIL_PORTFOLIO.flatMap((r) => r.destinos.flatMap((d) => d.subs)).map((s, i) => ({
        "@type": "ListItem", position: i + 1, name: s.name,
      })),
    },
  ];

  const sel = "h-11 w-full min-w-0 rounded-md border border-input bg-background px-3 text-sm";
  return (
    <>
      <SEO
        title={`Roteiros de natureza pelo Brasil: ${TOTAL} viagens | Create Travel`}
        description="Amazônia, Pantanal, Bonito, Chapadas, Jalapão, Lençóis Maranhenses, Noronha e mais: roteiros dia a dia, lodges e fazendas, valores a partir de. A Create Travel personaliza sua viagem."
        canonicalPath="/roteiros-brasil"
        ogImage={heroAsset.url}
        keywords="roteiros brasil natureza, viagem amazônia lodge, pantanal roteiro, bonito roteiro, chapada diamantina roteiro, jalapão roteiro, lençóis maranhenses roteiro, fernando de noronha roteiro, ecoturismo brasil"
        jsonLd={jsonLd}
      />
      <Header />
      <main>
        <section className="relative flex min-h-[460px] items-end overflow-hidden">
          <img src={heroAsset.url} alt="Anavilhanas, Rio Negro — um dos roteiros desta coleção" className="absolute inset-0 h-full w-full object-cover" loading="eager" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/40 to-transparent" />
          <div className="container-editorial relative z-10 pb-12 text-white">
            <Breadcrumbs items={[{ label: "Brasil", href: "/brasil" }, { label: "Roteiros pelo Brasil" }]} />
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.25em] text-gold">Create Travel · Brasil</p>
            <h1 className="mt-2 font-serif text-4xl md:text-6xl">O Brasil inteiro, em {TOTAL} roteiros</h1>
          </div>
        </section>

        <section className="container-editorial max-w-4xl py-12 text-lg leading-relaxed text-foreground/85">
          <p>Viajar pelo Brasil é atravessar vários países sem trocar de língua. Num mesmo mapa cabem a maior floresta tropical do planeta e um deserto de dunas com lagoas de água da chuva; rios tão transparentes que se bebe da flutuação e planaltos de arenito mais antigos que a própria ideia de Brasil. Esta coleção reúne {TOTAL} roteiros por esse território — organizados por destino: primeiro a região, depois o estado, depois o lugar, e só então as viagens, cada uma com seu lodge, sua fazenda, sua pousada.</p>
          <p className="mt-4">Há roteiros para quem mede a viagem em trilhas e travessias, e roteiros para quem a mede em redes, varandas e mesas postas. Há saídas em grupo com data marcada e viagens que partem todos os dias. Em cada ficha, o roteiro dia a dia, o que está incluído e a tabela de valores quando publicados — e, quando um dado não é público, ele fica com a nossa equipe, a um contato de distância.</p>
          <p className="mt-4 font-serif text-xl text-navy">A Create Travel é especialista em personalizar viagens: cada roteiro desta coleção pode ser ajustado em datas, ritmo, hospedagem e experiências ao perfil de quem viaja.</p>
        </section>

        <section className="border-y border-border bg-background">
          <div className="container-editorial grid gap-3 py-4 sm:grid-cols-2 lg:grid-cols-5">
            <select aria-label="Região" className={sel} value={regiao} onChange={(e) => set("regiao", e.target.value, ["destino", "sub"])}>
              <option value="">Todas as regiões</option>
              {BRASIL_PORTFOLIO.map((r) => <option key={r.name}>{r.name}</option>)}
            </select>
            <select aria-label="Estado / destino" className={sel} value={destino} onChange={(e) => set("destino", e.target.value, ["sub"])}>
              <option value="">Todos os estados / destinos</option>
              {destinos.map((d) => <option key={d.name}>{d.name}</option>)}
            </select>
            <select aria-label="Sub-destino" className={sel} value={sub} onChange={(e) => set("sub", e.target.value)}>
              <option value="">Todos os sub-destinos</option>
              {[...new Set(subs.map((s) => s.name))].map((s) => <option key={s}>{s}</option>)}
            </select>
            <select aria-label="Duração" className={sel} value={dur} onChange={(e) => set("duracao", e.target.value)}>
              <option value="">Qualquer duração</option>
              {DURATION_BUCKETS.map((b) => <option key={b.id} value={b.id}>{b.label}</option>)}
            </select>
            <label className="relative block">
              <span className="sr-only">Buscar roteiro</span>
              <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input type="search" placeholder="Buscar: lodge, trilha, cachoeira…" className={`${sel} pl-9`} value={q} onChange={(e) => set("q", e.target.value)} />
            </label>
          </div>
          {filtering && (
            <div className="container-editorial flex items-center justify-between pb-3 text-sm text-muted-foreground">
              <span>{found} {found === 1 ? "roteiro encontrado" : "roteiros encontrados"}</span>
              <button type="button" className="font-semibold text-emerald hover:underline" onClick={() => setSp(new URLSearchParams(), { replace: true })}>Limpar filtros</button>
            </div>
          )}
        </section>

        <div className="container-editorial pb-20">
          {filtering ? (
            found ? results.map((r) => <SubSection key={r.key} sub={r.sub} trips={r.trips} />)
              : <p className="py-16 text-center text-muted-foreground">Nenhum roteiro com esses filtros. A Create Travel é especialista em personalizar viagens — fale com a nossa equipe.</p>
          ) : (
            BRASIL_PORTFOLIO.map((r) => (
              <section key={r.name} className="mt-14">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
                  {r.destinos.reduce((n, d) => n + d.subs.reduce((m, s) => m + s.trips.length, 0), 0)} roteiros
                </p>
                <h2 className="mt-1 font-serif text-3xl text-navy md:text-4xl">{r.name}</h2>
                <p className="mt-3 max-w-3xl leading-relaxed text-foreground/80">{r.intro}</p>
                <div className="mt-6 border-b border-border">{r.destinos.map((d) => <DestinoBlock key={d.name} d={d} />)}</div>
              </section>
            ))
          )}
        </div>
      </main>
      <Footer />
    </>
  );
};

export default RoteirosBrasil;
