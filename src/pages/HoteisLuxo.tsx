import { Link, useSearchParams } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SEO } from "@/components/SEO";
import { HotelDataStatus } from "@/components/HotelDataStatus";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CONTACT } from "@/lib/types";
import {
  HOTEL_INTRO, HOTEL_PORTFOLIO_DESCRIPTION, filterHotels, hotelPath, useHotelIndex, HOTEL_QUOTE_LINE, HOTEL_REGIONS, HOTEL_TYPES, type HotelCardData,
} from "@/lib/hoteisLuxo";

const uniq = (xs: string[]) => [...new Set(xs)].sort((a, b) => a.localeCompare(b, "pt"));

const HotelCard = ({ h }: { h: HotelCardData }) => {
  const { photo } = h;
  return (
    <Link to={hotelPath(h.slug)} className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card transition hover:shadow-card">
      <div className="aspect-[3/2] overflow-hidden bg-muted">
        {photo && <img src={photo.url} alt={photo.alt} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">{h.city} · {h.country}</p>
        <h3 className="mt-2 font-serif text-2xl text-navy">{h.name}</h3>
        <p className="mt-2 flex-1 italic leading-relaxed text-foreground/75">{h.subtitle}</p>
        <span className="mt-4 text-sm font-semibold text-emerald group-hover:underline">Conhecer a propriedade</span>
      </div>
    </Link>
  );
};

const HoteisLuxo = () => {
  const { data, isPending, isError, refetch } = useHotelIndex();
  if (isPending || !data) return <HotelDataStatus error={!isPending || isError} onRetry={() => refetch()} />;
  return <Portfolio hotels={data} />;
};

const Portfolio = ({ hotels }: { hotels: HotelCardData[] }) => {
  const total = hotels.length;
  const [sp, setSp] = useSearchParams();
  const regiao = sp.get("regiao") ?? "";
  const pais = sp.get("pais") ?? "";
  const cidade = sp.get("cidade") ?? "";
  const tipo = sp.get("tipo") ?? "";
  const set = (k: string, v: string, reset: string[] = []) => {
    const n = new URLSearchParams(sp);
    v ? n.set(k, v) : n.delete(k);
    reset.forEach((r) => n.delete(r));
    setSp(n, { replace: true });
  };
  const filtering = !!(regiao || pais || cidade || tipo);
  const inRegion = filterHotels(hotels, { regiao });
  const inCountry = filterHotels(inRegion, { pais });
  const results = filterHotels(hotels, { regiao, pais, cidade, tipo });
  const regions = HOTEL_REGIONS.filter((r) => hotels.some((h) => h.region === r));

  const jsonLd = [
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CONTACT.domain}/` },
        { "@type": "ListItem", position: 2, name: "Create Signature - Hotéis de Luxo", item: `${CONTACT.domain}/hoteis-de-luxo` },
      ],
    },
    {
      "@context": "https://schema.org", "@type": "ItemList", name: "Create Signature - Hotéis de Luxo",
      numberOfItems: total,
      itemListElement: hotels.map((h, i) => ({
        "@type": "ListItem", position: i + 1, name: h.name, url: `${CONTACT.domain}${hotelPath(h.slug)}`,
      })),
    },
  ];
  const cover = hotels.find((h) => h.photo)?.photo;
  const sel = "h-11 w-full min-w-0 rounded-md border border-input bg-background px-3 text-sm";

  return (
    <>
      <SEO
        title="Create Signature - Hotéis de Luxo | Create Travel"
        description={HOTEL_PORTFOLIO_DESCRIPTION}
        canonicalPath="/hoteis-de-luxo"
        ogImage={cover?.url ?? undefined}
        keywords="hotéis de luxo, melhores hotéis do mundo, hotel de luxo Brasil, hotel de luxo Europa, resort de luxo, lodge de safári, viagem de luxo personalizada"
        jsonLd={jsonLd}
      />
      <Header />
      <main>
        <section className="relative flex min-h-[460px] items-end overflow-hidden bg-navy">
          {cover && <img src={cover.url} alt={cover.alt} className="absolute inset-0 h-full w-full object-cover" loading="eager" />}
          <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/40 to-transparent" />
          <div className="container-editorial relative z-10 pb-12 text-white">
            <div className="[&_.breadcrumb]:flex-wrap [&_.breadcrumb]:text-white/80 [&_.breadcrumb_span]:text-white/80 [&_.breadcrumb_a]:text-white/80">
            <Breadcrumbs items={[{ label: "Create Signature - Hotéis de Luxo" }]} />
            </div>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.25em] text-gold">Create Travel · Portfólio</p>
            <h1 className="mt-2 font-serif text-4xl md:text-6xl">Create Signature - Hotéis de Luxo</h1>
            <p className="mt-4 text-lg text-white/90">{total} propriedades selecionadas no Brasil e no mundo</p>
          </div>
        </section>

        <section className="container-editorial max-w-4xl py-12 text-lg leading-relaxed text-foreground/85">
          {HOTEL_INTRO.map((text, i) => <p key={text} className={i ? "mt-4" : undefined}>{text}</p>)}
          <p className="mt-4 font-serif text-xl text-navy">A Create Travel é especialista em personalizar viagens: cada hotel desta coleção entra em um roteiro desenhado para o seu ritmo. {HOTEL_QUOTE_LINE}</p>
        </section>

        <section className="border-y border-border bg-background">
          <div className="container-editorial grid gap-3 py-4 sm:grid-cols-2 lg:grid-cols-4">
            <select aria-label="Região" className={sel} value={regiao} onChange={(e) => set("regiao", e.target.value, ["pais", "cidade"])}>
              <option value="">Todas as regiões</option>
              {regions.map((r) => <option key={r}>{r}</option>)}
            </select>
            <select aria-label="País" className={sel} value={pais} onChange={(e) => set("pais", e.target.value, ["cidade"])}>
              <option value="">Todos os países</option>
              {uniq(inRegion.map((h) => h.country)).map((c) => <option key={c}>{c}</option>)}
            </select>
            <select aria-label="Cidade" className={sel} value={cidade} onChange={(e) => set("cidade", e.target.value)}>
              <option value="">Todas as cidades</option>
              {uniq(inCountry.map((h) => h.city)).map((c) => <option key={c}>{c}</option>)}
            </select>
            <select aria-label="Tipo" className={sel} value={tipo} onChange={(e) => set("tipo", e.target.value)}>
              <option value="">Todos os tipos</option>
              {Object.entries(HOTEL_TYPES).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
            </select>
          </div>
          {filtering && (
            <div className="container-editorial flex items-center justify-between pb-3 text-sm text-muted-foreground">
              <span>{results.length} {results.length === 1 ? "propriedade encontrada" : "propriedades encontradas"}</span>
              <button type="button" className="font-semibold text-emerald hover:underline" onClick={() => setSp(new URLSearchParams(), { replace: true })}>Limpar filtros</button>
            </div>
          )}
        </section>

        <div className="container-editorial pb-16">
          {filtering ? (
            results.length ? (
              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{results.map((h) => <HotelCard key={h.slug} h={h} />)}</div>
            ) : (
              <p className="py-16 text-center text-muted-foreground">Nenhuma propriedade com esses filtros. A Create Travel é especialista em personalizar viagens — consulte nossa equipe.</p>
            )
          ) : (
            regions.map((r) => {
              const list = hotels.filter((h) => h.region === r);
              return (
                <section key={r} className="mt-14">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">{list.length} {list.length === 1 ? "propriedade" : "propriedades"}</p>
                  <h2 className="mt-1 font-serif text-3xl text-navy md:text-4xl">{r}</h2>
                  <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{list.map((h) => <HotelCard key={h.slug} h={h} />)}</div>
                </section>
              );
            })
          )}
        </div>

        <section className="container-editorial max-w-4xl pb-20 text-center">
          <p className="font-serif text-2xl text-navy">{HOTEL_QUOTE_LINE}</p>
          <div className="mt-6 flex justify-center"><WhatsAppButton params={{ type: "Hospedagem", name: "Create Signature - Hotéis de Luxo" }} label="Consultar nossa equipe" /></div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default HoteisLuxo;
