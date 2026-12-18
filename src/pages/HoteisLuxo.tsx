import { Link, useSearchParams } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SEO } from "@/components/SEO";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CONTACT } from "@/lib/types";
import {
  filterHotels, hotelPath, hotelPhotoUrl, HOTEL_QUOTE_LINE, HOTEL_REGIONS, HOTEL_TYPES, LUXURY_HOTELS, type LuxuryHotel,
} from "@/lib/hoteisLuxo";

const TOTAL = LUXURY_HOTELS.length;
const uniq = (xs: string[]) => [...new Set(xs)].sort((a, b) => a.localeCompare(b, "pt"));

const HotelCard = ({ h }: { h: LuxuryHotel }) => {
  const photo = hotelPhotoUrl(h.photos[0]?.file);
  return (
    <Link to={hotelPath(h.slug)} className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card transition hover:shadow-card">
      <div className="aspect-[3/2] overflow-hidden bg-muted">
        {photo && <img src={photo} alt={h.photos[0].alt} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />}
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
  const inRegion = filterHotels(LUXURY_HOTELS, { regiao });
  const inCountry = filterHotels(inRegion, { pais });
  const results = filterHotels(LUXURY_HOTELS, { regiao, pais, cidade, tipo });
  const regions = HOTEL_REGIONS.filter((r) => LUXURY_HOTELS.some((h) => h.region === r));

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
      numberOfItems: TOTAL,
      itemListElement: LUXURY_HOTELS.map((h, i) => ({
        "@type": "ListItem", position: i + 1, name: h.name, url: `${CONTACT.domain}${hotelPath(h.slug)}`,
      })),
    },
  ];
  const cover = hotelPhotoUrl(LUXURY_HOTELS.find((h) => h.photos.length)?.photos[0].file);
  const sel = "h-11 w-full min-w-0 rounded-md border border-input bg-background px-3 text-sm";

  return (
    <>
      <SEO
        title="Create Signature - Hotéis de Luxo | Create Travel"
        description="Create Signature - Hotéis de Luxo: o portfólio da Create Travel reúne palácios urbanos, refúgios de praia, lodges de safári e ilhas privativas no Brasil e no mundo, com orçamento personalizado pela nossa equipe."
        canonicalPath="/hoteis-de-luxo"
        ogImage={cover ?? undefined}
        keywords="hotéis de luxo, melhores hotéis do mundo, hotel de luxo Brasil, hotel de luxo Europa, resort de luxo, lodge de safári, viagem de luxo personalizada"
        jsonLd={jsonLd}
      />
      <Header />
      <main>
        <section className="relative flex min-h-[460px] items-end overflow-hidden bg-navy">
          {cover && <img src={cover} alt={LUXURY_HOTELS.find((h) => h.photos.length)!.photos[0].alt} className="absolute inset-0 h-full w-full object-cover" loading="eager" />}
          <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/40 to-transparent" />
          <div className="container-editorial relative z-10 pb-12 text-white">
            <Breadcrumbs items={[{ label: "Create Signature - Hotéis de Luxo" }]} />
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.25em] text-gold">Create Travel · Portfólio</p>
            <h1 className="mt-2 font-serif text-4xl md:text-6xl">Create Signature - Hotéis de Luxo</h1>
          </div>
        </section>

        <section className="container-editorial max-w-4xl py-12 text-lg leading-relaxed text-foreground/85">
          <p>Há hotéis em que se dorme e hotéis que se tornam o motivo da viagem. Um palácio diante de um canal, uma villa entre vinhedos, uma tenda aberta para a savana, uma casa sobre a areia onde o dia começa com o barulho do mar: este portfólio reúne propriedades em que a arquitetura, a mesa e o serviço contam a história do lugar onde estão.</p>
          <p className="mt-4">A coleção está organizada como se viaja: primeiro a região do mundo, depois o país e a cidade. Em cada página, o lugar e a propriedade são apresentados com contexto verificado — a história da casa, os quartos, a gastronomia, o bem-estar e as experiências que só existem ali.</p>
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
              const list = LUXURY_HOTELS.filter((h) => h.region === r);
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
