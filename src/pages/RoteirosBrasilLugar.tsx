import { Link, useParams } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SEO } from "@/components/SEO";
import { PortfolioTripCard } from "@/components/PortfolioTripCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import NotFound from "@/pages/NotFound";
import { CONTACT } from "@/lib/types";
import { findPlace, formatBRL, placeFaqs, placePath, PORTFOLIO_PLACES, portfolioPhotoUrl } from "@/lib/brasilPortfolio";

const RoteirosBrasilLugar = () => {
  const { slug } = useParams();
  const place = findPlace(slug);
  if (!place) return <NotFound />;
  const { r, d, s } = place;
  const photo = portfolioPhotoUrl(s.photo);
  const prices = s.trips.map((t) => t.from).filter((n): n is number => !!n);
  const from = prices.length ? Math.min(...prices) : null;
  const faqs = placeFaqs(place);
  const url = `${CONTACT.domain}${placePath(place.slug)}`;
  const related = PORTFOLIO_PLACES.filter((p) => p.d === d && p !== place).slice(0, 6);
  const lead = s.lugar[0] ?? r.intro;
  const description = `Conheça pacotes e roteiros em ${s.name} (${d.name}), com dia a dia, hospedagem${from ? ` e valores a partir de ${formatBRL(from)} por pessoa` : ""}. Personalize sua viagem com a Create Travel.`;

  const jsonLd = [
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CONTACT.domain}/` },
        { "@type": "ListItem", position: 2, name: "Roteiros pelo Brasil", item: `${CONTACT.domain}/roteiros-brasil` },
        { "@type": "ListItem", position: 3, name: s.name, item: url },
      ],
    },
    {
      "@context": "https://schema.org", "@type": "ItemList", name: `Pacotes e roteiros em ${s.name} — Create Travel`,
      numberOfItems: s.trips.length,
      itemListElement: s.trips.map((t, i) => ({
        "@type": "ListItem", position: i + 1,
        item: {
          "@type": "TouristTrip", name: t.title, touristType: "Viajantes de alto padrão",
          provider: { "@type": "TravelAgency", name: "Create Travel", url: CONTACT.domain },
          ...(t.from ? { offers: { "@type": "Offer", price: t.from, priceCurrency: "BRL", url } } : {}),
        },
      })),
    },
    {
      "@context": "https://schema.org", "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];

  return (
    <>
      <SEO
        title={`${s.name}: pacotes e roteiros | Create Travel`}
        description={description}
        canonicalPath={placePath(place.slug)}
        ogImage={photo ?? undefined}
        keywords={`${s.name} roteiro, viagem ${s.name}, ${s.name} pacote, ${s.name} hospedagem, ${d.name} roteiro, ecoturismo ${d.name}`}
        jsonLd={jsonLd}
      />
      <Header />
      <main>
        <section className="relative flex min-h-[420px] items-end overflow-hidden bg-navy">
          {photo && <img src={photo} alt={s.photoAlt || s.name} className="absolute inset-0 h-full w-full object-cover" loading="eager" />}
          <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/40 to-transparent" />
          <div className="container-editorial relative z-10 pb-12 text-white">
            <Breadcrumbs items={[{ label: "Roteiros pelo Brasil", href: "/roteiros-brasil" }, { label: s.name }]} />
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.25em] text-gold">{r.name} · {d.name}</p>
            <h1 className="mt-2 font-serif text-4xl md:text-6xl">{s.name}: pacotes e roteiros personalizados</h1>
            <p className="mt-3 text-lg text-white/90">
              {s.trips.length} {s.trips.length === 1 ? "roteiro" : "roteiros"}{from ? ` · a partir de ${formatBRL(from)} por pessoa` : ""}
            </p>
          </div>
        </section>

        <section className="container-editorial max-w-4xl py-12">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">O lugar</h2>
          {(s.lugar.length ? s.lugar : [lead]).map((p, i) => (
            <p key={i} className="mt-3 text-lg leading-relaxed text-foreground/85">{p}</p>
          ))}
          <p className="mt-5 font-serif text-xl text-navy">A Create Travel é especialista em personalizar viagens: cada roteiro abaixo pode ser ajustado em datas, ritmo, hospedagem e experiências.</p>
        </section>

        <section className="container-editorial pb-12">
          <h2 className="font-serif text-3xl text-navy">Pacotes e roteiros em {s.name}</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {s.trips.map((t, i) => <PortfolioTripCard key={t.title + i} trip={t} />)}
          </div>
        </section>

        <section className="container-editorial max-w-4xl pb-12">
          <h2 className="font-serif text-3xl text-navy">Perguntas frequentes</h2>
          <div className="mt-4 divide-y divide-border border-y border-border">
            {faqs.map((f) => (
              <details key={f.q} className="py-4">
                <summary className="cursor-pointer font-semibold text-foreground">{f.q}</summary>
                <p className="mt-2 leading-relaxed text-foreground/80">{f.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-8">
            <WhatsAppButton params={{ type: "Roteiro", name: `${s.name} (${d.name})` }} />
          </div>
        </section>

        {related.length > 0 && (
          <section className="container-editorial pb-20">
            <h2 className="font-serif text-2xl text-navy">Mais em {d.name}</h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              {related.map((p) => (
                <li key={p.slug}><Link to={placePath(p.slug)} className="inline-block rounded-full border border-border px-4 py-2 text-sm hover:border-emerald hover:text-emerald">{p.s.name}</Link></li>
              ))}
              <li><Link to="/roteiros-brasil" className="inline-block rounded-full border border-border px-4 py-2 text-sm font-semibold text-emerald">Todos os roteiros pelo Brasil</Link></li>
            </ul>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
};

export default RoteirosBrasilLugar;
