import { useParams, Navigate, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { MessageCircle, ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { incomingPackageOffers } from "@/lib/incomingPackages";
import { incomingStory } from "@/lib/brazilPackage";
import { Footer } from "@/components/Footer";
import { HreflangTags } from "@/components/HreflangTags";
import { SUPPORTED_LANGS, toContentLang, type ContentLang } from "@/i18n/config";
import { INCOMING_COPY } from "@/lib/incomingCopy";
import {
  INCOMING_EXTRA,
  EXTRA_HTML_LANG,
  EXTRA_OG_LOCALE,
  extraDestText,
  isExtraLang,
} from "@/lib/incomingExtra";
import { INCOMING_DESTINATIONS } from "@/lib/incomingDestinations";
import {
  INCOMING_HTML_LANG,
  INCOMING_OG_LOCALE,
  type IncLang,
} from "@/lib/incomingGeo";

import { generateIncomingWhatsAppLink } from "@/lib/whatsappI18n";
import { CONTACT } from "@/lib/types";
import { useLang } from "@/hooks/useLang";
import { BrazilBiomeMap } from "@/components/BrazilBiomeMap";
import { BRASIL_VIVO_UI } from "@/lib/brasilVivoCopy";
import { BRASIL_AVENTURA_UI } from "@/lib/brasilAventuraCopy";
import { Leaf, Mountain } from "lucide-react";
import biomesHero from "@/assets/incoming-biomes-hero.jpg";

const SITE_URL = "https://createtravel.tur.br";

const Incoming = () => {
  // The route is mounted at /:lang/incoming; useLang reads the prefix.
  const lang = useLang();
  const { lang: paramLang } = useParams<{ lang: string }>();

  // Defensive: if URL lang is not a foreign one, redirect.
  if (paramLang && !(SUPPORTED_LANGS as readonly string[]).includes(paramLang)) {
    return <Navigate to="/" replace />;
  }
  if (lang === "pt") {
    return <Navigate to="/" replace />;
  }

  const cLang = toContentLang(lang) as Exclude<ContentLang, "pt">;
  const copy = isExtraLang(lang) ? INCOMING_EXTRA[lang].copy : INCOMING_COPY[cLang];
  const htmlLang = isExtraLang(lang)
    ? EXTRA_HTML_LANG[lang]
    : INCOMING_HTML_LANG[cLang as IncLang];
  const ogLocale = isExtraLang(lang)
    ? EXTRA_OG_LOCALE[lang]
    : INCOMING_OG_LOCALE[cLang as IncLang];
  const destText = (d: { slug: string; name: Record<string, string>; blurb: Record<string, string> }) =>
    extraDestText(lang, d.slug, { name: d.name[cLang], blurb: d.blurb[cLang] });
  const whatsappLink = generateIncomingWhatsAppLink({ lang });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": `${SITE_URL}/#organization`,
    name: "Create Travel",
    url: `${SITE_URL}/`,
    description: copy.meta.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Avenida Paulista, 1765, 7º andar, Conj. 72 - Bela Vista",
      addressLocality: "São Paulo",
      addressRegion: "SP",
      postalCode: "01311-930",
      addressCountry: "BR",
    },
    telephone: CONTACT.whatsapp,
    email: CONTACT.email,
    areaServed: "Brazil",
    knowsLanguage: [
      "pt-BR", "en", "es", "it", "de", "ja", "ko", "zh", "ar", "he",
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    inLanguage: htmlLang,
    mainEntity: copy.faqs.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  // ItemList of the destination pages: helps crawlers and answer engines
  // enumerate what we actually cover in Brazil.
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: copy.meta.title,
    itemListElement: INCOMING_DESTINATIONS.map((d, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: destText(d).name,
      description: destText(d).blurb,
      url: `${SITE_URL}/${lang}/brazil-guides/${d.slug}`,
    })),
  };

  const speakableJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    url: `${SITE_URL}/${lang}/incoming`,
    inLanguage: htmlLang,
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "h2", ".ai-summary", ".faq-question", ".faq-answer"],
    },
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <html lang={htmlLang} />
        <title>{copy.meta.title}</title>
        <meta name="description" content={copy.meta.description} />
        <meta name="keywords" content={copy.meta.keywords} />
        <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1" />
        <link rel="canonical" href={`${SITE_URL}/${lang}/incoming`} />
        <meta property="og:title" content={copy.meta.title} />
        <meta property="og:description" content={copy.meta.description} />
        <meta property="og:url" content={`${SITE_URL}/${lang}/incoming`} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Create Travel" />
        <meta property="og:locale" content={ogLocale} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={copy.meta.title} />
        <meta name="twitter:description" content={copy.meta.description} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(itemListJsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(speakableJsonLd)}</script>
      </Helmet>

      <HreflangTags basePath="/incoming" />

      <Header />

      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden min-h-[80vh] flex items-center">
        <div
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(to right, hsl(var(--primary) / 0.85) 0%, hsl(var(--primary) / 0.7) 45%, hsl(var(--primary) / 0.45) 100%), linear-gradient(to bottom, hsl(var(--primary) / 0.4) 0%, transparent 40%, hsl(var(--primary) / 0.85) 100%), url(${biomesHero})`,
          }}
        />
        <div className="container-editorial relative z-10 text-primary-foreground">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-sm uppercase tracking-[0.3em] text-gold mb-6"
          >
            {copy.hero.eyebrow}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-4xl md:text-6xl lg:text-7xl leading-tight max-w-4xl mb-6 text-gold"
          >
            {copy.hero.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-serif italic text-xl md:text-2xl lg:text-3xl max-w-2xl text-gold/90 mb-10"
          >
            {copy.hero.subtitle}
          </motion.p>
          <motion.a
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-accent inline-flex items-center gap-2"
          >
            <MessageCircle size={18} />
            <span>{copy.hero.cta}</span>
          </motion.a>
        </div>
      </section>

      {/* Intro */}
      {(lang === "es" || lang === "en") && (
        <section className="bg-background border-b border-border py-12">
          <div className="container-editorial">
            {copy.offers && (
              <div className="max-w-2xl mb-10">
                <h2 className="font-serif text-3xl md:text-4xl mb-3 text-foreground">
                  {copy.offers.heading}
                </h2>
                <p className="text-muted-foreground text-lg">
                  {copy.offers.subheading}
                </p>
              </div>
            )}
          </div>
          <div className="container-editorial divide-y divide-border">
            {incomingPackageOffers(lang).map(offer => (
              <article key={offer.slug} className="grid md:grid-cols-[1fr_auto] gap-6 items-center py-8 first:pt-0 last:pb-0">
                <div className="max-w-3xl">
                  <p className="text-sm text-emerald mb-2">{offer.dates} · {offer.duration}</p>
                  <h2 className="font-serif text-3xl mb-3">{offer.title}</h2>
                  <p className="text-lg font-medium text-foreground">{offer.price}</p>
                  <p className="text-sm text-muted-foreground mt-1">{offer.basis}</p>
                  <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground mt-4">
                    {offer.inclusions.map(inclusion => <li key={inclusion}>{inclusion}</li>)}
                  </ul>
                  <p className="text-sm text-muted-foreground mt-3">{offer.exclusion}</p>
                </div>
                <div className="flex flex-col items-start gap-3">
                  <Button asChild size="lg" className="whitespace-normal h-auto py-3 text-center"><Link to={offer.path}>{offer.button}</Link></Button>
                  <Button asChild variant="outline" className="whitespace-normal h-auto py-3"><a href={offer.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} />{offer.quote}</a></Button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
      <section className="py-20 lg:py-28">
        <div className="container-editorial max-w-3xl">
          <h2 className="font-serif text-3xl md:text-4xl mb-8 text-foreground">
            {copy.intro.heading}
          </h2>
          <div className="space-y-6">
            {copy.intro.paragraphs.map((p, i) => (
              <p
                key={i}
                className={`text-lg leading-relaxed text-muted-foreground${i === 0 ? " ai-summary" : ""}`}
              >
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Brazil by biomes — interactive map */}
      {copy.biomesMap && (
        <section className="py-20 lg:py-28 bg-muted/20">
          <div className="container-editorial">
            <div className="max-w-2xl mb-12">
              <p className="text-xs uppercase tracking-[0.25em] text-gold mb-3">
                {copy.biomesMap.eyebrow}
              </p>
              <h2 className="font-serif text-3xl md:text-4xl mb-4 text-foreground">
                {copy.biomesMap.heading}
              </h2>
              <p className="text-muted-foreground text-lg">
                {copy.biomesMap.subheading}
              </p>
            </div>
            <BrazilBiomeMap lang={lang} />
          </div>
        </section>
      )}

      {/* Brasil Vivo CTA — link to translated conservation hub */}
      {(() => {
        const bv = BRASIL_VIVO_UI[cLang];
        return (
          <section className="py-16 lg:py-20 bg-primary text-primary-foreground">
            <div className="container-editorial grid md:grid-cols-[1fr_auto] gap-8 items-center">
              <div className="max-w-2xl">
                <p className="text-xs uppercase tracking-[0.25em] text-gold mb-3 flex items-center gap-2">
                  <Leaf size={14} /> {bv.hero.eyebrow}
                </p>
                <h2 className="font-serif text-3xl md:text-4xl mb-4">
                  {bv.hero.title}
                </h2>
                <p className="text-primary-foreground/85 leading-relaxed">
                  {bv.hero.subtitle}
                </p>
              </div>
              <Link
                to={`/${lang}/brasil-vivo`}
                className="btn-accent inline-flex items-center gap-2 justify-self-start md:justify-self-end whitespace-nowrap"
              >
                {bv.hero.cta}
              </Link>
            </div>
          </section>
        );
      })()}

      {/* Brasil Aventura CTA — link to translated outdoor adventure hub */}
      {(() => {
        const ba = BRASIL_AVENTURA_UI[cLang];
        return (
          <section className="py-16 lg:py-20 bg-card border-y border-border">
            <div className="container-editorial grid md:grid-cols-[1fr_auto] gap-8 items-center">
              <div className="max-w-2xl">
                <p className="text-xs uppercase tracking-[0.25em] text-gold mb-3 flex items-center gap-2">
                  <Mountain size={14} /> {ba.hero.eyebrow}
                </p>
                <h2 className="font-serif text-3xl md:text-4xl mb-4 text-foreground">
                  {ba.hero.title}
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  {ba.hero.subtitle}
                </p>
              </div>
              <Link
                to={`/${lang}/brasil-aventura`}
                className="btn-accent inline-flex items-center gap-2 justify-self-start md:justify-self-end whitespace-nowrap"
              >
                {ba.hero.cta}
              </Link>
            </div>
          </section>
        );
      })()}




      {/* Destinations grid */}
      <section className="py-20 lg:py-28 bg-muted/30">
        <div className="container-editorial">
          <div className="max-w-2xl mb-12">
            <h2 className="font-serif text-3xl md:text-4xl mb-4 text-foreground">
              {copy.destinations.heading}
            </h2>
            <p className="text-muted-foreground text-lg">
              {copy.destinations.subheading}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {INCOMING_DESTINATIONS.map((d, i) => {
              // Every card links to the full Brazil guide for that
              // destination (available in all four languages).
              const CardWrapper: React.ElementType = Link;
              const wrapperProps = { to: `/${lang}/brazil-guides/${d.slug}` };
              return (
                <motion.article
                  key={d.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="group rounded-lg overflow-hidden bg-card shadow-sm hover:shadow-xl transition-shadow"
                >
                  <CardWrapper {...wrapperProps} className="block h-full">
                    <div className="aspect-[4/5] overflow-hidden">
                      <img
                        src={d.image}
                        alt={destText(d).name}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-1 text-xs text-gold uppercase tracking-wider mb-2">
                        <MapPin size={12} />
                        <span>Brasil</span>
                      </div>
                      <h3 className="font-serif text-xl mb-2 text-foreground">
                        {destText(d).name}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {destText(d).blurb}
                      </p>
                    </div>
                  </CardWrapper>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 lg:py-28">
        <div className="container-editorial">
          <div className="max-w-2xl mb-12">
            <h2 className="font-serif text-3xl md:text-4xl mb-4 text-foreground">
              {copy.process.heading}
            </h2>
            <p className="text-muted-foreground text-lg">
              {copy.process.subheading}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {copy.process.steps.map((step) => (
              <div
                key={step.title}
                className="border-l-2 border-gold pl-6 py-2"
              >
                <h3 className="font-serif text-xl mb-3 text-foreground">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="py-20 lg:py-28 bg-primary text-primary-foreground">
        <div className="container-editorial max-w-3xl">
          <h2 className="font-serif text-3xl md:text-4xl mb-10">
            {copy.trust.heading}
          </h2>
          <ul className="space-y-4">
            {copy.trust.items.map((item) => (
              <li key={item} className="flex gap-3 items-start text-lg">
                <span className="text-gold mt-1.5">✦</span>
                <span className="text-primary-foreground/90">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Real traveller story — authorised editorial account (ES/EN only) */}
      {(() => {
        if (lang !== "es" && lang !== "en") return null;
        const story = incomingStory(lang);
        if (!story) return null;
        return (
          <section className="py-20 lg:py-28 bg-muted/20">
            <div className="container-editorial">
              <div className="max-w-2xl mb-12">
                <h2 className="font-serif text-3xl md:text-4xl mb-4 text-foreground">
                  {story.heading}
                </h2>
                <p className="text-muted-foreground text-lg">
                  {story.subheading}
                </p>
              </div>
              <figure className="grid md:grid-cols-[1fr_1.4fr] gap-8 md:gap-12 items-start max-w-5xl">
                {story.photo && (
                  <img
                    src={story.photo}
                    alt={story.photoAlt}
                    loading="lazy"
                    className="w-full aspect-[4/3] object-cover rounded-lg"
                  />
                )}
                <blockquote>
                  <h3 className="font-serif text-2xl mb-4 text-foreground">
                    {story.title}
                  </h3>
                  {story.quote.split("\n\n").map((par) => (
                    <p
                      key={par.slice(0, 24)}
                      className="text-muted-foreground leading-relaxed mb-4"
                    >
                      {par}
                    </p>
                  ))}
                  <figcaption className="text-sm text-foreground font-medium">
                    {story.author} · {story.meta}
                  </figcaption>
                  <p className="text-xs text-muted-foreground mt-3 leading-relaxed">
                    {story.guaranteeNote}
                  </p>
                  <Button asChild variant="link" className="px-0 mt-2">
                    <Link to={story.linkPath}>
                      {story.linkLabel}
                      <ArrowRight size={16} />
                    </Link>
                  </Button>
                </blockquote>
              </figure>
            </div>
          </section>
        );
      })()}

      {/* Expertise — full Brazil coverage */}
      <section className="py-20 lg:py-28 bg-muted/30">
        <div className="container-editorial max-w-4xl">
          <h2 className="font-serif text-3xl md:text-4xl mb-6 text-foreground">
            {copy.expertise.heading}
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground mb-10">
            {copy.expertise.lead}
          </p>
          <p className="text-xs uppercase tracking-[0.25em] text-gold mb-4">
            {copy.expertise.destinationsLabel}
          </p>
          <p className="text-base leading-relaxed text-foreground/90 mb-10">
            {copy.expertise.destinations}
          </p>
          <div className="border-l-2 border-gold pl-6 py-2">
            <p className="text-base md:text-lg leading-relaxed text-muted-foreground italic">
              {copy.expertise.biomes}
            </p>
          </div>
        </div>
      </section>

      {/* FAQ — semantic SEO for AI Overviews + ChatGPT/Perplexity */}
      <section className="py-20 lg:py-28">
        <div className="container-editorial max-w-3xl">
          <h2 className="font-serif text-3xl md:text-4xl mb-3 text-foreground">
            {copy.faqs.heading}
          </h2>
          <p className="text-muted-foreground text-lg mb-12">
            {copy.faqs.subheading}
          </p>
          <div className="space-y-8">
            {copy.faqs.items.map((item) => (
              <div key={item.q} className="border-l-2 border-gold pl-6 py-1">
                <h3 className="faq-question font-serif text-xl md:text-2xl mb-3 text-foreground">
                  {item.q}
                </h3>
                <p className="faq-answer text-base md:text-lg leading-relaxed text-muted-foreground">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 lg:py-28">
        <div className="container-editorial max-w-2xl text-center">
          <h2 className="font-serif text-3xl md:text-5xl mb-6 text-foreground">
            {copy.cta.heading}
          </h2>
          <p className="text-lg text-muted-foreground mb-10">
            {copy.cta.subheading}
          </p>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-accent inline-flex items-center gap-2"
          >
            <MessageCircle size={20} />
            <span>{copy.cta.button}</span>
          </a>
          <div className="mt-10">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-gold transition-colors"
            >
              <ArrowLeft size={14} />
              <span>{copy.back}</span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Incoming;
