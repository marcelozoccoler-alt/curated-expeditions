Keep international campaign packages, their destination relationships and guide-to-package offers in browser-independent typed data shared by pages and prerender, so translated prices, inclusions and crawler-visible links stay consistent.
Keep travel-book day photos in the city/day keyed FOTOS registry and render them through FotosDoDia; this keeps the online itinerary and printable album in sync.
Keep new batch departures in typed GrupoLote data modules aggregated by GRUPOS_LOTE, so routes and departure cards reuse GrupoGuiaPage consistently.
Use optional priceLabels for departures without triple occupancy, so listing prices and room categories match the source document rather than array-position assumptions.
Keep testimonials and their photo albums in the shared testimonials registry; optional received dates and absent travel dates or hometowns must remain distinct, so rendering and structured data do not invent client details.- Foreign-language incoming and brazil-guides pages are pre-rendered to static HTML at build (scripts/prerender-incoming.ts) because AI crawlers do not run JavaScript; keep that page data importable without browser APIs.

- International campaign packages are BrazilPackageDef entries in BRAZIL_PACKAGES (src/lib/brazilPackage.ts, which defines the first package inline; the others are one module per package under src/lib/brazilPackages/); the page, prerender, sitemap, incoming banner and guide teasers all iterate the registry so a new package needs only data plus its photos in BrazilPackage VISUALS.
- Incoming landing pages must also be emitted by prerender; their package previews reuse incomingPackageOffers from the source registry so crawler and visitor prices, inclusions and links agree.
- Published memorial books use a typed page manifest generated from the approved PDF, with CDN page assets and extracted reading text; this preserves identical pagination, photographs and credits without duplicating the city/day itinerary photo registry.
- The memorial web reader renders native editorial text and individual PDF-clipped photographs from a browser-independent editorial manifest; clipping the final composite preserves approved retouches and avoids showing hidden superseded images. Keep the approved print PDF separate from the web presentation.
- Keep bespoke memorial landmark line drawings in MemorialLandmarks, separate from the reader navigation, so editorial illustrations remain focused and use semantic theme colors.

- Create Signature trips carry an optional `guide` ("Guia brasileiro" | "Guia local"); local-guide Signature groups live in localGuideExtra and are highlighted via signatureLocalGuideTrips so home, Signature page and group pages stay in sync.
- Keep the Capitais film metadata shared by groups and book pages; load the privacy-enhanced YouTube player only after a visitor clicks, without autoplay, to preserve page performance.

- Keep Portuguese domestic destination data free of priced itineraries except for individually authorized destination pilots; retain informational destinations and separate foreign-language Incoming packages to honor publication scope.
