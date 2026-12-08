import { useEffect, useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, MapPin, Compass, Sparkles, ArrowRight } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { RelatedGroups } from "@/components/RelatedGroups";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { StayCard } from "@/components/StayCard";
import { ItinerariesSection } from "@/components/ItinerariesSection";
import { DestinationItinerary } from "@/components/DestinationItinerary";
import { SEO } from "@/components/SEO";
import { getDestinationBySlug, destinations } from "@/lib/destinations";
import { getDestinationItinerary } from "@/lib/destinationItineraries";
import { stays as allStays } from "@/lib/stays";
import { getTagsByIds, getHighlightParts, getBeyondUsualParts, CONTACT } from "@/lib/types";
import { getRelatedDiaryForDestination } from "@/lib/relatedDiary";

import { getDestinationImage } from "@/lib/destinationImages";
import {
  buildDestinationKeywords,
  buildDestinationIntentFAQs,
  mergeFAQs,
  buildSpeakableSchema,
} from "@/lib/seoIntents";
import {
  buildAiSummary,
  buildExpandedIntentFAQs,
  buildEntityLinkingPhrases,
  buildIntentMicroContexts,
  buildDestinationStructured,
} from "@/lib/geoContext";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  ImageRegenPanel,
  getStoredOverride,
  setStoredOverride,
  clearStoredOverride,
} from "@/components/ImageRegenPanel";

const DestinoDetail = () => {
  const { "*": slug } = useParams();
  const destination = slug ? getDestinationBySlug(slug) : undefined;
  const [override, setOverride] = useState<string | null>(null);
  const [isAuthed, setIsAuthed] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    if (destination) setOverride(getStoredOverride(destination.id));
  }, [slug, destination?.id]);

  useEffect(() => {
    import("@/integrations/supabase/client").then(({ supabase }) => {
      supabase.auth.getSession().then(({ data }) => setIsAuthed(!!data.session));
      const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setIsAuthed(!!s));
      return () => sub.subscription.unsubscribe();
    });
  }, []);

  if (!destination) return <Navigate to="/destinos" replace />;

  const tags = getTagsByIds(destination.tags);
  const heroImage =
    override ||
    destination.imageOverrideUrl ||
    getDestinationImage(destination.id) ||
    `https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&h=900&fit=crop`;

  const relatedStays = allStays.filter((s) => destination.stays.includes(s.slug));
  const otherInContinent = destinations
    .filter((d) => d.continent === destination.continent && d.id !== destination.id)
    .slice(0, 3);
  const relatedDiary = getRelatedDiaryForDestination(destination, 3);
  const curatedItinerary = getDestinationItinerary(destination.slug);

  // Absolute URL for og:image and JSON-LD (crawlers/AI need absolute URLs)
  const domain = CONTACT.domain.replace(/\/$/, "");
  const absoluteImage = heroImage.startsWith("http")
    ? heroImage
    : `${domain}${heroImage.startsWith("/") ? "" : "/"}${heroImage}`;
  const pageUrl = `${domain}/destinos/${destination.slug}`;
  const tagLabels = tags.map((t) => t.label);

  // SEO title ≤60 chars: front-load intent real de busca + marca quando couber
  const titleLong = `${destination.name}, ${destination.country}: o que fazer e roteiro`;
  const titleShort = `${destination.name}: o que fazer, melhor época e roteiro`;
  const seoTitle = destination.seoTitle
    ? destination.seoTitle
    : titleLong.length <= 47
      ? `${titleLong} | Create`
      : titleShort.length <= 47
        ? `${titleShort} | Create`
        : titleLong;
  const tagsForDesc = tagLabels.slice(0, 3).join(", ").toLowerCase();
  const introClean = destination.intro.replace(/\s+/g, " ").trim();
  const baseDesc =
    introClean.length > 70
      ? introClean.slice(0, 70).replace(/[,.;:]\s*\S*$/, "") + "…"
      : introClean;
  const seoDescription = destination.seoDescription
    ? destination.seoDescription
    : `${destination.name}, ${destination.country}: melhor época, o que fazer e roteiro autoral sob medida. ${baseDesc} Fale com um travel designer.`;

  // Keywords semânticas para Google + IAs (ChatGPT, Perplexity, Gemini, AI Overviews)
  const seoKeywords = buildDestinationKeywords(destination);

  // FAQ expandido: autoral + intents universais + intents GEO (sem preço)
  const allFaqs = mergeFAQs(
    mergeFAQs(
      mergeFAQs(destination.faq, curatedItinerary?.faqs ?? []),
      buildDestinationIntentFAQs(destination)
    ),
    buildExpandedIntentFAQs(destination)
  );

  // Blocos GEO (Generative Engine Optimization) — feitos para ChatGPT, Gemini, Perplexity
  const aiSummary = buildAiSummary(destination);
  const entityLinking = buildEntityLinkingPhrases(destination);
  const intentBlocks = buildIntentMicroContexts(destination);
  const structured = buildDestinationStructured(destination);

  // FAQ JSON-LD
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    mainEntity: allFaqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  // Speakable (assistentes de voz + LLMs)
  const speakableSchema = buildSpeakableSchema(pageUrl);

  // TouristDestination — sinaliza para Google e IA (ChatGPT, Perplexity, Gemini)
  const touristSchema = {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: destination.name,
    description: aiSummary,
    url: pageUrl,
    image: absoluteImage,
    touristType: tagLabels,
    address: {
      "@type": "PostalAddress",
      addressCountry: destination.country,
      addressRegion: destination.region,
    },
    includesAttraction: destination.highlights.slice(0, 8).map((h) => {
      const { title, story } = getHighlightParts(h);
      return {
        "@type": "TouristAttraction",
        name: title,
        ...(story ? { description: story.slice(0, 280) } : {}),
      };
    }),
    additionalProperty: [
      { "@type": "PropertyValue", name: "Tipo de destino", value: structured.tipo },
      { "@type": "PropertyValue", name: "Duração ideal", value: structured.duracao_ideal },
      { "@type": "PropertyValue", name: "Melhor época", value: structured.melhor_epoca },
      { "@type": "PropertyValue", name: "Moeda local", value: structured.moeda },
      { "@type": "PropertyValue", name: "Idioma", value: structured.idioma },
      { "@type": "PropertyValue", name: "Fuso horário", value: structured.fuso_horario },
    ],
    subjectOf: entityLinking.map((text) => ({
      "@type": "CreativeWork",
      about: destination.name,
      text,
    })),
  };

  // BreadcrumbList — breadcrumb visual no Google
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: `${domain}/` },
      { "@type": "ListItem", position: 2, name: "Destinos", item: `${domain}/destinos` },
      {
        "@type": "ListItem",
        position: 3,
        name: destination.continent,
        item: `${domain}/destinos?c=${encodeURIComponent(destination.continent)}`,
      },
      { "@type": "ListItem", position: 4, name: destination.name, item: pageUrl },
    ],
  };

  // Trip + TravelAgency provider — sinaliza que a Create Travel oferece este roteiro
  const tripSchema = {
    "@context": "https://schema.org",
    "@type": "Trip",
    name: curatedItinerary?.title ?? `Roteiro sob medida: ${destination.name}`,
    description: curatedItinerary?.summary ?? `Roteiro com curadoria Create Travel em ${destination.name}, ${destination.country}.`,
    url: curatedItinerary ? `${pageUrl}#${curatedItinerary.id}` : pageUrl,
    image: curatedItinerary ? `${domain}${curatedItinerary.hero.src}` : absoluteImage,
    itinerary: {
      "@type": "ItemList",
      itemListElement: curatedItinerary
        ? curatedItinerary.days.map((day, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "TouristAttraction",
              "@id": `${pageUrl}#${curatedItinerary.id}-dias`,
              name: `${day.day}: ${day.location}`,
              description: day.description,
            },
          }))
        : destination.highlights.slice(0, 6).map((h, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "TouristAttraction",
              "@id": `${pageUrl}#highlight-${i + 1}`,
              name: getHighlightParts(h).title,
            },
          })),
    },
    ...(curatedItinerary
      ? {
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: curatedItinerary.currency,
            lowPrice: curatedItinerary.startingPrice,
            highPrice: curatedItinerary.highestPrice,
            offerCount: curatedItinerary.priceCategories.reduce((total, category) => total + category.rows.length, 0),
            url: `${pageUrl}#${curatedItinerary.id}-valores`,
          },
        }
      : {}),
    provider: { "@id": "https://createtravel.tur.br/#organization" },
  };

  return (
    <div className="min-h-screen flex flex-col">
      <SEO
        title={seoTitle}
        description={seoDescription}
        canonicalPath={`/destinos/${destination.slug}`}
        keywords={seoKeywords}
        ogImage={absoluteImage}
        ogType="article"
        jsonLd={[faqSchema, touristSchema, breadcrumbSchema, tripSchema, speakableSchema]}
      />
      <Header />
      <WhatsAppButton variant="float" />
      {isAuthed && (
        <ImageRegenPanel
          destinationId={destination.id}
          defaultPrompt={destination.imageAiPrompt || `Ultra realistic editorial travel photo of ${destination.name}, ${destination.country}, golden hour, cinematic, no people.`}
          currentImage={heroImage}
          hasOverride={!!override}
          onApply={(url) => {
            setStoredOverride(destination.id, url);
            setOverride(url);
          }}
          onReset={() => {
            clearStoredOverride(destination.id);
            setOverride(null);
          }}
        />
      )}

      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt={`${destination.name}, ${destination.country}`}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 hero-overlay" />
        </div>
        <div className="container-editorial relative z-10 pb-12 text-primary-foreground">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <p className="text-caption text-gold mb-3">
              {destination.continent} · {destination.region}
            </p>
            <h1 className="heading-hero mb-4">{destination.name}</h1>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-primary-foreground/85">
              <span className="flex items-center gap-2">
                <MapPin size={16} /> {destination.country}
              </span>
              <span className="flex items-center gap-2">
                <Calendar size={16} /> {destination.bestTime}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="container-editorial">
        <Breadcrumbs
          items={[
            { label: "Destinos", href: "/destinos" },
            { label: destination.continent, href: `/destinos?c=${destination.continent}` },
            { label: destination.name },
          ]}
        />
      </div>

      {curatedItinerary && <DestinationItinerary itinerary={curatedItinerary} />}

      {/* Intro & tags */}
      <section className="section-padding pt-12">
        <div className="container-editorial grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <p className="text-editorial text-lg text-foreground">{destination.intro}</p>

            <div className="flex flex-wrap gap-2">
              {tags.map((t) => (
                <Link key={t.id} to={`/destinos`} className="tag">
                  {t.label}
                </Link>
              ))}
            </div>

            <section className="intent-blocks space-y-4" aria-label={`Contextos de busca para ${destination.name}`}>
              <h2 className="heading-section">
                Por que {destination.name} pode ser sua próxima viagem
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {intentBlocks.map((block, i) => (
                  <article
                    key={i}
                    className="rounded-lg bg-card border border-border/60 p-5 space-y-2"
                  >
                    <p className="text-caption text-gold">{block.intent}</p>
                    <h3 className="font-serif text-lg text-foreground">
                      {block.question}
                    </h3>
                    <p className="text-sm text-foreground/85 leading-relaxed">
                      {block.answer}
                    </p>
                  </article>
                ))}
              </div>
            </section>



            {/* Highlights */}
            <div className="space-y-4">
              <h2 className="heading-section flex items-center gap-3">
                <Compass className="text-gold" size={28} />
                Destaques
              </h2>
              {destination.highlights.some((h) => getHighlightParts(h).story) && (
                <p className="text-sm text-muted-foreground -mt-2">
                  Clique nos destaques com seta para sentir como é vivenciá-los.
                </p>
              )}
              <Accordion type="multiple" className="grid sm:grid-cols-2 gap-3">
                {destination.highlights.map((h, i) => {
                  const { title, story } = getHighlightParts(h);
                  if (!story) {
                    return (
                      <div
                        key={i}
                        className="rounded-lg bg-muted/60 border border-border/50 px-4 py-4 flex gap-3 items-start"
                      >
                        <span className="text-gold font-semibold shrink-0">0{i + 1}</span>
                        <span className="text-foreground font-medium">{title}</span>
                      </div>
                    );
                  }
                  return (
                    <AccordionItem
                      key={i}
                      value={`h-${i}`}
                      className="rounded-lg bg-muted/60 border border-border/50 px-4 data-[state=open]:border-gold/60 data-[state=open]:bg-card transition-colors"
                    >
                      <AccordionTrigger className="hover:no-underline py-4 text-left">
                        <span className="flex gap-3 items-start pr-2">
                          <span className="text-gold font-semibold shrink-0">0{i + 1}</span>
                          <span className="text-foreground font-medium">{title}</span>
                        </span>
                      </AccordionTrigger>
                      <AccordionContent className="pb-5 pl-9 pr-1 text-foreground/85 leading-relaxed text-[15px]">
                        {story}
                      </AccordionContent>
                    </AccordionItem>
                  );
                })}
              </Accordion>
            </div>

            {/* Beyond usual */}
            <div className="space-y-4">
              <h2 className="heading-section flex items-center gap-3">
                <Sparkles className="text-gold" size={28} />
                Além do óbvio
              </h2>
              <ul className="space-y-3">
                {destination.beyondUsual.map((b, i) => {
                  const { title } = getBeyondUsualParts(b);
                  const cleanTitle = title.replace(/\.$/, "");
                  return (
                    <li
                      key={i}
                      className="rounded-lg border-l-4 border-gold bg-card shadow-sm px-5 py-4 text-foreground"
                    >
                      {cleanTitle}
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* AI Summary — resumo pensado para citação por LLMs (ChatGPT, Gemini, Perplexity) */}
            <section
              className="ai-summary rounded-2xl border border-border/60 bg-muted/40 p-6 space-y-4"
              aria-label={`Resumo de ${destination.name} para busca e IA`}
            >
              <p className="text-caption text-gold">Em resumo</p>
              <p className="text-editorial text-foreground leading-relaxed">
                {aiSummary}
              </p>
              <ul className="space-y-2 text-sm text-foreground/85 leading-relaxed">
                {entityLinking.slice(0, 5).map((phrase, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-gold shrink-0">·</span>
                    <span>{phrase}</span>
                  </li>
                ))}
              </ul>
              <dl className="grid sm:grid-cols-2 gap-x-6 gap-y-2 pt-4 border-t border-border/60 text-sm">
                <div className="flex gap-2">
                  <dt className="text-muted-foreground">Tipo:</dt>
                  <dd className="text-foreground capitalize">{structured.tipo}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="text-muted-foreground">Duração ideal:</dt>
                  <dd className="text-foreground">{structured.duracao_ideal}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="text-muted-foreground">Melhor época:</dt>
                  <dd className="text-foreground">{structured.melhor_epoca}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="text-muted-foreground">Moeda:</dt>
                  <dd className="text-foreground">{structured.moeda}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="text-muted-foreground">Idioma:</dt>
                  <dd className="text-foreground">{structured.idioma}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="text-muted-foreground">Fuso horário:</dt>
                  <dd className="text-foreground">{structured.fuso_horario}</dd>
                </div>
              </dl>
            </section>
          </div>

          {/* Sidebar CTA */}
          <aside className="lg:col-span-1">
            <div className="sticky top-28 p-6 rounded-2xl bg-gradient-hero text-primary-foreground shadow-lg">
              <p className="text-caption text-gold mb-3">Curadoria personalizada</p>
              <h3 className="text-2xl font-serif font-semibold mb-3">
                Vamos criar seu roteiro em {destination.name}?
              </h3>
              <p className="text-primary-foreground/85 mb-6 text-sm leading-relaxed">
                Conte sua janela de viagem e o que importa para você. A Create Travel monta
                uma proposta sob medida.
              </p>
              <WhatsAppButton
                variant="cta"
                label="Criar roteiro sob medida"
                params={{
                  type: "Destino",
                  name: destination.name,
                  tags: destination.tags,
                }}
                className="w-full"
              />
              <div className="mt-6 pt-6 border-t border-primary-foreground/20 space-y-2 text-sm text-primary-foreground/80">
                <p>
                  <strong className="text-primary-foreground">Melhor época:</strong>{" "}
                  {destination.bestTime}
                </p>
                <p>
                  <strong className="text-primary-foreground">Região:</strong>{" "}
                  {destination.region}, {destination.country}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Stays */}
      {relatedStays.length > 0 && (
        <section className="section-padding bg-muted">
          <div className="container-editorial">
            <p className="text-caption text-gold mb-3">Hospedagens selecionadas</p>
            <h2 className="heading-section mb-10">Onde nos hospedamos</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedStays.map((s, i) => (
                <StayCard key={s.slug} stay={s} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Itineraries with pricing */}
      {destination.itineraries && destination.itineraries.length > 0 && (
        <ItinerariesSection
          itineraries={destination.itineraries}
          destinationName={destination.name}
          destinationTags={destination.tags}
        />
      )}



      {/* FAQ — perguntas + intents conversacionais para Google e IAs */}
      <section className="section-padding">
        <div className="container-editorial max-w-4xl">
          <p className="text-caption text-gold mb-3">Perguntas frequentes</p>
          <h2 className="heading-section mb-8">
            Perguntas frequentes sobre {destination.name}, {destination.country}
          </h2>
          <FAQSection faqs={allFaqs} />
        </div>
      </section>

      {/* Related */}
      {otherInContinent.length > 0 && (
        <section className="section-padding bg-muted">
          <div className="container-editorial">
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="text-caption text-gold mb-3">Continue explorando</p>
                <h2 className="heading-section">Outros destinos em {destination.continent}</h2>
              </div>
              <Link
                to="/destinos"
                className="hidden md:flex items-center gap-2 text-gold hover:text-gold-light font-medium"
              >
                Ver todos <ArrowRight size={18} />
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {otherInContinent.map((d) => (
                <Link
                  key={d.id}
                  to={`/destinos/${d.slug}`}
                  className="group block rounded-xl overflow-hidden bg-card shadow-sm hover:shadow-card-hover transition-all"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={
                        getDestinationImage(d.id) ||
                        d.imageOverrideUrl ||
                        `https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop`
                      }
                      alt={d.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-muted-foreground uppercase tracking-wider">
                      {d.region}
                    </p>
                    <h3 className="heading-card text-foreground mt-1">{d.name}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {relatedDiary.length > 0 && (
        <section className="section-padding">
          <div className="container-editorial">
            <p className="text-caption text-gold mb-3">Do Blog Create Travel</p>
            <h2 className="heading-section mb-8">
              Leituras para se aprofundar em {destination.name}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {relatedDiary.map((p) => (
                <Link
                  key={p.slug}
                  to={`/diario/${p.slug}`}
                  className="group block p-5 border border-border rounded-xl hover:border-gold transition-colors bg-card"
                >
                  <div className="text-xs text-gold font-semibold tracking-wider mb-2">
                    {p.category.toUpperCase()} · {p.readingMinutes} MIN
                  </div>
                  <div className="text-base font-serif text-foreground group-hover:text-gold transition-colors line-clamp-3">
                    {p.h1}
                  </div>
                </Link>
              ))}
            </div>
            <div className="mt-6">
              <Link to="/diario" className="text-sm font-medium text-gold hover:text-gold-light inline-flex items-center gap-2">
                Ver todo o Blog <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </section>
      )}

      <RelatedGroups
        terms={[destination.name, destination.country, destination.region].filter(Boolean)}
        title={`Grupos com saída para ${destination.country}`}
        intro="Saídas em grupo já confirmadas passando por este destino — com guia acompanhante do Brasil ou guia local, hospedagem, traslados e visitas incluídas."
      />

      <Footer />
    </div>
  );
};

export default DestinoDetail;
