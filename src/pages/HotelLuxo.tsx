import { Link, useParams } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SEO } from "@/components/SEO";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { HotelDataStatus } from "@/components/HotelDataStatus";
import NotFound from "@/pages/NotFound";
import { CONTACT } from "@/lib/types";
import {
  hotelDescription, hotelPath, useHotelPage, HOTEL_CLOSING, HOTEL_QUOTE_LINE, HOTEL_TYPES,
} from "@/lib/hoteisLuxo";

const HotelLuxo = () => {
  const { slug } = useParams();
  const { data: h, isPending, isError, refetch } = useHotelPage(slug);
  if (isPending || isError) return <HotelDataStatus error={isError} onRetry={() => refetch()} />;
  if (!h) return <NotFound />;
  const { photos, related } = h;
  const [cover, ...gallery] = photos;
  const url = `${CONTACT.domain}${hotelPath(h.slug)}`;
  const description = hotelDescription(h);

  const jsonLd = [
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${CONTACT.domain}/` },
        { "@type": "ListItem", position: 2, name: "Create Signature - Hotéis de Luxo", item: `${CONTACT.domain}/hoteis-de-luxo` },
        { "@type": "ListItem", position: 3, name: h.name, item: url },
      ],
    },
    {
      "@context": "https://schema.org", "@type": "LodgingBusiness", name: h.name, description: h.intro,
      address: { "@type": "PostalAddress", addressLocality: h.city, addressCountry: h.country },
      ...(cover ? { image: photos.map((p) => p.url) } : {}),
    },
  ];

  return (
    <>
      <SEO
        title={`${h.name}, ${h.city}: hotel de luxo | Create Travel`}
        description={description.slice(0, 300)}
        canonicalPath={hotelPath(h.slug)}
        ogImage={cover?.url ?? undefined}
        keywords={`${h.name}, hotel de luxo ${h.city}, hotel de luxo ${h.country}, onde ficar em ${h.city}, viagem de luxo ${h.country}`}
        jsonLd={jsonLd}
      />
      <Header />
      <main>
        <section className="relative flex min-h-[480px] items-end overflow-hidden bg-navy">
          {cover && <img src={cover.url} alt={cover.alt} className="absolute inset-0 h-full w-full object-cover" loading="eager" {...{ fetchpriority: "high" }} />}
          <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/40 to-transparent" />
          <div className="container-editorial relative z-10 pb-12 text-white">
            <div className="[&_.breadcrumb]:flex-wrap [&_.breadcrumb]:text-white/80 [&_.breadcrumb_span]:text-white/80 [&_.breadcrumb_a]:text-white/80">
            <Breadcrumbs items={[{ label: "Create Signature - Hotéis de Luxo", href: "/hoteis-de-luxo" }, { label: h.name }]} />
            </div>
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.25em] text-gold">{h.region} · {h.country} · {h.city}</p>
            <h1 className="mt-2 font-serif text-4xl md:text-6xl">{h.name}</h1>
            <p className="mt-3 max-w-3xl font-serif text-xl italic text-white/90 md:text-2xl">{h.subtitle}</p>
            {cover?.credit && <p className="mt-3 text-xs text-white/70">Foto: {cover.credit}</p>}
          </div>
        </section>

        <section className="container-editorial max-w-4xl pt-12">
          {h.notice && <p role="note" className="mb-6 rounded-lg border border-gold/40 bg-gold/10 p-5 text-lg text-foreground">{h.notice}</p>}
          <ul className="flex flex-wrap gap-2">
            {h.types.map((t) => (
              <li key={t}><Link to={`/hoteis-de-luxo?tipo=${t}`} className="inline-block rounded-full border border-border px-3 py-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:border-emerald hover:text-emerald">{HOTEL_TYPES[t] ?? t}</Link></li>
            ))}
          </ul>
          <p className="mt-6 font-serif text-2xl leading-relaxed text-navy">{h.intro}</p>
        </section>

        <section className="container-editorial max-w-4xl py-10">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">O lugar</h2>
          {h.lugar.map((p, i) => <p key={i} className="mt-3 text-lg leading-relaxed text-foreground/85">{p}</p>)}
        </section>

        {gallery.length > 0 && (
          <section className="container-editorial pb-4">
            <div className={`grid gap-3 ${gallery.length > 1 ? "sm:grid-cols-2" : ""} ${gallery.length > 2 ? "lg:grid-cols-3" : ""}`}>
              {gallery.map((p) => (
                <figure key={p.url}>
                  <img src={p.url} alt={p.alt} loading="lazy" decoding="async" className="aspect-[3/2] w-full rounded-lg object-cover" />
                  {p.credit && <figcaption className="mt-1 text-xs text-muted-foreground">Foto: {p.credit}</figcaption>}
                </figure>
              ))}
            </div>
          </section>
        )}

        <section className="container-editorial max-w-4xl py-10">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">A propriedade</h2>
          {h.propriedade.map((s) => (
            <div key={s.h} className="mt-6">
              <h3 className="font-serif text-2xl text-navy">{s.h}</h3>
              {s.t.map((p, i) => <p key={i} className="mt-3 text-lg leading-relaxed text-foreground/85">{p}</p>)}
            </div>
          ))}
        </section>

        <section className="bg-muted/60">
          <div className="container-editorial max-w-4xl py-12">
            <p className="font-serif text-2xl text-navy">{HOTEL_CLOSING}</p>
            <p className="mt-4 text-lg font-semibold text-foreground">{HOTEL_QUOTE_LINE}</p>
            <div className="mt-6"><WhatsAppButton params={{ type: "Hospedagem", name: `${h.name} (${h.city}, ${h.country})` }} label="Consultar nossa equipe" /></div>
          </div>
        </section>

        {related.length > 0 && (
          <section className="container-editorial py-14">
            <h2 className="font-serif text-2xl text-navy">Outras propriedades do portfólio</h2>
            <ul className="mt-4 flex flex-wrap gap-3">
              {related.map((x) => (
                <li key={x.slug}><Link to={hotelPath(x.slug)} className="inline-block rounded-full border border-border px-4 py-2 text-sm hover:border-emerald hover:text-emerald">{x.name} · {x.city}</Link></li>
              ))}
              <li><Link to="/hoteis-de-luxo" className="inline-block rounded-full border border-border px-4 py-2 text-sm font-semibold text-emerald">Create Signature - Hotéis de Luxo</Link></li>
            </ul>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
};

export default HotelLuxo;
