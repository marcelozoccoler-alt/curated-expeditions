import { ArrowDown, Check, Info, MapPin, X } from "lucide-react";
import { FAQSection } from "@/components/FAQSection";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import type { DestinationItinerary as DestinationItineraryData, ItineraryPhoto } from "@/lib/destinationItineraries";

function Photo({ photo, className = "" }: { photo: ItineraryPhoto; className?: string }) {
  return (
    <figure className={`relative overflow-hidden rounded-xl bg-muted ${className}`}>
      <img
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading="lazy"
        className="h-full w-full object-cover"
      />
      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary/90 via-primary/45 to-transparent px-5 pb-4 pt-14 text-sm text-primary-foreground">
        {photo.caption}
      </figcaption>
    </figure>
  );
}

function SectionTitle({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <h3 id={id} className="scroll-mt-28 font-serif text-2xl sm:text-3xl text-foreground leading-tight">
      {children}
    </h3>
  );
}

export function DestinationItinerary({ itinerary }: { itinerary: DestinationItineraryData }) {
  const whatsAppParams = {
    type: "Roteiro" as const,
    name: itinerary.title,
    duration: itinerary.chips[0],
  };

  return (
    <section id={itinerary.id} aria-labelledby={`${itinerary.id}-title`} className="scroll-mt-24 border-y border-border bg-muted/35 section-padding">
      <div className="container-editorial max-w-6xl">
        <header className="max-w-4xl">
          <p className="text-caption text-gold mb-3">Roteiro Create Travel · {itinerary.eyebrow}</p>
          <h2 id={`${itinerary.id}-title`} className="heading-section mb-4">{itinerary.title}</h2>
          <p className="text-editorial text-lg text-muted-foreground">{itinerary.summary}</p>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Resumo do roteiro">
            {itinerary.chips.map((chip) => (
              <li key={chip} className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground">
                {chip}
              </li>
            ))}
          </ul>
        </header>

        <Photo photo={itinerary.hero} className="mt-8 aspect-[3/2] sm:aspect-[16/8]" />

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_320px] xl:gap-14">
          <div className="min-w-0 space-y-12">
            <div className="space-y-5 text-editorial text-foreground/90">
              {itinerary.intro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>

            <section aria-labelledby={`${itinerary.id}-experiencias`} className="space-y-5">
              <SectionTitle id={`${itinerary.id}-experiencias`}>O que você vai viver</SectionTitle>
              <ul className="grid gap-3 sm:grid-cols-2">
                {itinerary.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3 rounded-lg border border-border/60 bg-card p-4 text-sm leading-relaxed text-foreground">
                    <Check className="mt-0.5 shrink-0 text-gold" size={17} aria-hidden="true" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </section>

            <div className="grid gap-4 sm:grid-cols-2">
              {itinerary.gallery.map((photo) => <Photo key={photo.src} photo={photo} className="aspect-[4/3]" />)}
            </div>

            <section aria-labelledby={`${itinerary.id}-lugar`} className="space-y-5">
              <SectionTitle id={`${itinerary.id}-lugar`}>{itinerary.contextTitle}</SectionTitle>
              <div className="space-y-4 leading-relaxed text-foreground/85">
                {itinerary.context.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              <dl className="grid gap-3 sm:grid-cols-2">
                {itinerary.seasons.map((season) => (
                  <div key={season.period} className="rounded-lg border-l-2 border-gold bg-card px-4 py-3">
                    <dt className="font-semibold text-foreground">{season.period}</dt>
                    <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{season.description}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section aria-labelledby={`${itinerary.id}-dias`} className="space-y-5">
              <SectionTitle id={`${itinerary.id}-dias`}>Roteiro dia a dia</SectionTitle>
              <ol className="space-y-4">
                {itinerary.days.map((day, index) => (
                  <li key={day.day} className="grid gap-3 rounded-xl border border-border/70 bg-card p-5 sm:grid-cols-[92px_1fr] sm:p-6">
                    <div className="flex items-center gap-2 sm:block">
                      <span className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">{day.day}</span>
                      <span className="ml-auto font-serif text-2xl text-muted-foreground/50 sm:mt-2 sm:block">0{index + 1}</span>
                    </div>
                    <div>
                      <h4 className="flex items-center gap-2 font-serif text-xl text-foreground"><MapPin size={17} className="text-gold" aria-hidden="true" />{day.location}</h4>
                      <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-foreground/80">{day.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="flex gap-3 rounded-lg border border-border/60 bg-background p-4 text-sm leading-relaxed text-muted-foreground">
                <Info className="mt-0.5 shrink-0 text-gold" size={18} aria-hidden="true" />
                <span><strong className="text-foreground">Observações:</strong> {itinerary.notes}</span>
              </p>
            </section>

            <Photo photo={itinerary.widePhoto} className="h-[220px] sm:h-auto sm:aspect-[3/1]" />

            <section aria-labelledby={`${itinerary.id}-propriedade`} className="space-y-5">
              <SectionTitle id={`${itinerary.id}-propriedade`}>{itinerary.propertyTitle}</SectionTitle>
              <div className="space-y-4 leading-relaxed text-foreground/85">
                {itinerary.property.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {itinerary.amenities.map((amenity) => (
                  <li key={amenity.title} className="rounded-lg bg-card border border-border/60 p-4">
                    <strong className="text-foreground">{amenity.title}</strong>
                    <span className="mt-1 block text-sm text-muted-foreground">{amenity.description}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby={`${itinerary.id}-hospedagem`} className="space-y-5">
              <SectionTitle id={`${itinerary.id}-hospedagem`}>Hospedagem</SectionTitle>
              <ul className="space-y-3">
                {itinerary.accommodation.map((item) => (
                  <li key={item.title} className="rounded-lg border-l-4 border-gold bg-card p-5">
                    <strong className="text-foreground">{item.title}</strong>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby={`${itinerary.id}-inclui`} className="space-y-5">
              <SectionTitle id={`${itinerary.id}-inclui`}>Inclui e não inclui</SectionTitle>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-border/60 bg-card p-5">
                  <h4 className="font-serif text-xl text-foreground">Inclui</h4>
                  <ul className="mt-4 space-y-3">
                    {itinerary.includes.map((item) => (
                      <li key={item} className="flex gap-2 text-sm leading-relaxed text-foreground/85"><Check size={17} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-border/60 bg-card p-5">
                  <h4 className="font-serif text-xl text-foreground">Não inclui</h4>
                  <ul className="mt-4 space-y-3">
                    {itinerary.excludes.map((item) => (
                      <li key={item} className="flex gap-2 text-sm leading-relaxed text-foreground/85"><X size={17} className="mt-0.5 shrink-0 text-muted-foreground" aria-hidden="true" />{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            <section aria-labelledby={`${itinerary.id}-valores`} className="space-y-5">
              <SectionTitle id={`${itinerary.id}-valores`}>Tabela completa de valores</SectionTitle>
              <p className="text-sm leading-relaxed text-muted-foreground">{itinerary.priceNote}</p>
              <p className="text-xs text-muted-foreground md:hidden">Deslize a tabela para o lado para ver todas as colunas.</p>
              {itinerary.priceCategories.map((category) => (
                <article key={category.name} className="overflow-hidden rounded-xl border border-border/70 bg-card">
                  <header className="flex flex-col gap-1 border-b border-border/60 px-5 py-4 sm:flex-row sm:items-baseline sm:justify-between">
                    <h4 className="font-serif text-xl text-foreground">{category.name}</h4>
                    <p className="text-sm text-muted-foreground">A partir de <strong className="text-gold">{category.from}</strong></p>
                  </header>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[590px] border-collapse text-left text-sm">
                      <caption className="sr-only">Valores por período para {category.name}, por pessoa</caption>
                      <thead className="bg-muted text-xs uppercase tracking-wider text-muted-foreground">
                        <tr><th scope="col" className="px-5 py-3">Período</th><th scope="col" className="px-4 py-3">Duplo</th><th scope="col" className="px-4 py-3">Single</th><th scope="col" className="px-4 py-3">Criança</th></tr>
                      </thead>
                      <tbody className="divide-y divide-border/60">
                        {category.rows.map((row) => (
                          <tr key={row.period} className={row.best ? "bg-gold/10" : undefined}>
                            <th scope="row" className="px-5 py-3 font-medium text-foreground">{row.period}</th>
                            <td className="px-4 py-3 font-semibold text-foreground">{row.double}</td>
                            <td className="px-4 py-3 text-foreground/85">{row.single}</td>
                            <td className="px-4 py-3 text-foreground/85">{row.child}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </article>
              ))}
              <div className="rounded-xl bg-primary p-5 text-primary-foreground">
                <p><strong>Pagamento:</strong> {itinerary.payment}</p>
                <p className="mt-2 text-xs leading-relaxed text-primary-foreground/75">{itinerary.paymentNote}</p>
              </div>
            </section>

            <section aria-labelledby={`${itinerary.id}-adicional`} className="space-y-5">
              <SectionTitle id={`${itinerary.id}-adicional`}>Adicional opcional</SectionTitle>
              <div className="overflow-hidden rounded-xl border border-border/70 bg-card">
                <div className="p-5">
                  <h4 className="font-serif text-xl text-foreground">{itinerary.optional.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{itinerary.optional.description}</p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                    <caption className="sr-only">Valores do adicional opcional em Manaus, por pessoa</caption>
                    <thead className="bg-muted text-xs uppercase tracking-wider text-muted-foreground">
                      <tr><th scope="col" className="px-5 py-3">Período</th><th scope="col" className="px-4 py-3">Single</th><th scope="col" className="px-4 py-3">Duplo</th></tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                      {itinerary.optional.rows.map((row) => (
                        <tr key={row.period}><th scope="row" className="px-5 py-3 font-medium text-foreground">{row.period}</th><td className="px-4 py-3 text-foreground/85">{row.single}</td><td className="px-4 py-3 text-foreground/85">{row.double}</td></tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            <section aria-labelledby={`${itinerary.id}-faq`} className="space-y-5">
              <SectionTitle id={`${itinerary.id}-faq`}>Perguntas de quem está planejando</SectionTitle>
              <FAQSection faqs={itinerary.faqs} />
            </section>
          </div>

          <aside className="rounded-2xl bg-primary p-6 text-primary-foreground shadow-lg lg:sticky lg:top-24" aria-label="Resumo e preço do roteiro Anavilhanas">
            <p className="text-caption text-gold">A partir de</p>
            <p className="mt-2 font-serif text-4xl">{itinerary.priceLabel}</p>
            <p className="mt-1 text-sm text-primary-foreground/75">por pessoa · Chalé Standard, duplo</p>
            <dl className="mt-6 divide-y divide-primary-foreground/15 border-y border-primary-foreground/15">
              {[
                ["Duração", itinerary.chips[0]],
                ["Saídas", "Diárias"],
                ["Hospedagem", itinerary.title],
                ["Acomodação", "Chalé Standard · 27 m²"],
                ["Regime", "Pensão completa"],
                ["Traslados", "Manaus–lodge incluídos"],
              ].map(([label, value]) => (
                <div key={label} className="grid grid-cols-[90px_1fr] gap-3 py-3 text-sm"><dt className="text-primary-foreground/65">{label}</dt><dd className="text-right font-medium">{value}</dd></div>
              ))}
            </dl>
            <p className="mt-5 rounded-lg bg-primary-foreground/10 p-3 text-sm leading-relaxed"><strong>Pagamento:</strong> {itinerary.payment}</p>
            <a href={`#${itinerary.id}-valores`} className="mt-4 inline-flex items-center gap-2 text-sm text-primary-foreground/80 underline underline-offset-4 hover:text-primary-foreground">
              Ver os 18 períodos <ArrowDown size={15} aria-hidden="true" />
            </a>
            <WhatsAppButton variant="cta" label="Consultar nossa equipe" params={whatsAppParams} className="mt-5 w-full" />
            <p className="mt-4 text-xs leading-relaxed text-primary-foreground/65">Valores por pessoa, parte terrestre, conforme os períodos da tabela.</p>
          </aside>
        </div>

        <div className="mt-14 rounded-2xl border border-gold/30 bg-card p-6 text-center sm:p-9">
          <p className="text-caption text-gold">Curadoria Create Travel</p>
          <p className="mx-auto mt-4 max-w-3xl font-serif text-2xl leading-relaxed text-foreground">{itinerary.closing}</p>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">Datas, ritmo, hotéis e experiências podem ser ajustados a quem viaja, com acompanhamento da equipe do primeiro contato ao retorno.</p>
          <WhatsAppButton variant="cta" label="Quero personalizar este roteiro" params={whatsAppParams} className="mt-6" />
        </div>
      </div>
    </section>
  );
}
