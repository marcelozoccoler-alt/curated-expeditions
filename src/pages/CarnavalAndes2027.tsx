import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BrasilPortfolioSpotlight } from "@/components/BrasilPortfolioSpotlight";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SEO } from "@/components/SEO";
import { FAQSection } from "@/components/FAQSection";
import mendozaImg from "@/assets/grupo-mendoza-reveillon-29-dezembro.jpg";
import saltaImg from "@/assets/grupo-salta-carnaval-2027.jpg";

const CANONICAL = "/carnaval-2027";
const whatsappParams = { type: "Roteiro" as const, name: "Carnaval 2027 nos Andes: Mendoza ou Salta" };

const trips = [
  {
    href: "/grupos/mendoza-carnaval-06-fevereiro-2027",
    img: mendozaImg,
    alt: "Vinhedos de Mendoza com a Cordilheira dos Andes ao fundo",
    kicker: "Vinhos e Andes",
    title: "Mendoza no tempo da vindima",
    dates: "06 a 11/02/2027 · 6 dias",
    price: "US$ 2.348",
    forWho: "Para quem quer desacelerar entre vinhedos, boa mesa e a Cordilheira.",
    points: ["Bodega Santa Julia com aula de empanadas e almoço harmonizado", "Alta Montanha até o mirante do Aconcágua", "Três vinícolas no Vale do Uco com almoço de três passos", "Voos LATAM e hotel NH Mendoza"],
  },
  {
    href: "/grupos/salta-jujuy-carnaval-2027",
    img: saltaImg,
    alt: "Cerro de los Siete Colores em Purmamarca, norte da Argentina",
    kicker: "Cores e cultura andina",
    title: "Salta e o Norte da Argentina",
    dates: "07 a 15/02/2027 · 9 dias",
    price: "US$ 2.998",
    forWho: "Para quem quer descobrir uma Argentina de vilarejos, cânions e montanhas coloridas.",
    points: ["Cachi, Rota 40 e Quebrada de las Flechas", "Vinhos de altitude em Cafayate", "Purmamarca, Humahuaca e o Hornocal, a Montanha das 14 Cores", "Salinas Grandes a cerca de 4.000 m"],
  },
];

const common = ["Guia acompanhante desde o Brasil", "Voo incluído com mala de 23 kg", "Hotéis de primeira categoria com café da manhã", "Sala VIP W Premium em Guarulhos", "Assistência médica de US$ 75.000 e seguro cancelamento", "Basta RG: sem passaporte nem visto"];

const faqs = [
  { q: "Qual a diferença entre Mendoza e Salta no Carnaval?", a: "Mendoza (06 a 11/02/2027, 6 dias) é dedicada a vinícolas, gastronomia e à Cordilheira dos Andes. Salta (07 a 15/02/2027, 9 dias) percorre vilarejos andinos, montanhas coloridas, o Hornocal e as Salinas Grandes. Os dois têm guia desde o Brasil." },
  { q: "Quanto custa cada viagem?", a: "Mendoza a partir de US$ 2.348 por pessoa em apto duplo; Salta a partir de US$ 2.998 por pessoa em apto duplo. Há opções em apto triplo e individual. IOF e taxas de aeroporto são cobrados à parte." },
  { q: "Preciso de passaporte?", a: "Não. Para a Argentina, brasileiros viajam com RG original em bom estado e emitido há menos de dez anos, ou passaporte válido." },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Carnaval 2027 nos Andes com guia desde o Brasil",
  itemListElement: trips.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.title, url: `https://createtravel.tur.br${t.href}` })),
};

const CarnavalAndes2027 = () => (
  <div className="min-h-screen">
    <SEO
      title="Carnaval 2027 nos Andes: Mendoza ou Salta com Guia"
      description="Troque a folia pelos Andes: Mendoza (06–11/02) ou Salta e Norte Argentino (07–15/02), com guia desde o Brasil, voo, hotéis escolhidos e sala VIP."
      canonicalPath={CANONICAL}
      ogImage={saltaImg}
      jsonLd={jsonLd}
      keywords="Carnaval 2027 viagem em grupo, Mendoza Carnaval, Salta Carnaval, viagem com guia brasileiro Argentina"
    />
    <Header />
    <WhatsAppButton variant="float" params={whatsappParams} />

    <section className="bg-gradient-hero text-white pt-32 pb-16">
      <div className="container-editorial max-w-3xl text-center">
        <p className="text-caption text-gold mb-4">Carnaval 2027 · Grupos com guia desde o Brasil</p>
        <h1 className="heading-hero mb-6">Neste Carnaval, troque a folia pelos Andes</h1>
        <p className="text-xl text-white/90 font-light">Dois roteiros completos, tudo organizado. Você só escolhe: vinhos ou cores?</p>
      </div>
    </section>

    <section className="section-padding">
      <div className="container-editorial grid md:grid-cols-2 gap-8">
        {trips.map((t) => (
          <article key={t.href} className="bg-card border border-border rounded-xl overflow-hidden shadow-card flex flex-col">
            <img src={t.img} alt={t.alt} className="w-full h-64 object-cover" width={800} height={450} />
            <div className="p-8 flex flex-col flex-1">
              <p className="text-caption text-gold mb-2">{t.kicker}</p>
              <h2 className="font-serif text-2xl font-semibold text-foreground mb-1">{t.title}</h2>
              <p className="text-sm text-muted-foreground mb-4">{t.dates}</p>
              <p className="text-foreground/85 mb-4">{t.forWho}</p>
              <ul className="space-y-2 mb-6">
                {t.points.map((p) => (
                  <li key={p} className="flex gap-2 text-sm"><Check className="text-emerald flex-shrink-0 mt-0.5" size={16} /><span>{p}</span></li>
                ))}
              </ul>
              <p className="mt-auto mb-5"><span className="text-xs uppercase tracking-wider text-muted-foreground">A partir de </span><span className="font-serif text-2xl font-semibold text-navy">{t.price}</span><span className="text-sm text-muted-foreground"> por pessoa (apto duplo)</span></p>
              <Link to={t.href} className="btn-primary self-start">Ver roteiro completo <ArrowRight size={18} /></Link>
            </div>
          </article>
        ))}
      </div>
    </section>

    <section className="section-padding bg-muted">
      <div className="container-editorial max-w-4xl text-center">
        <h2 className="heading-section text-foreground mb-8">Nos dois roteiros</h2>
        <ul className="grid sm:grid-cols-2 gap-4 text-left">
          {common.map((c) => (
            <li key={c} className="flex gap-3 bg-card border border-border rounded-xl p-4"><Check className="text-emerald flex-shrink-0" size={18} /><span>{c}</span></li>
          ))}
        </ul>
        <p className="text-sm text-muted-foreground mt-6">IOF e taxas de aeroporto à parte. Valores sujeitos a disponibilidade.</p>
        <div className="mt-8"><WhatsAppButton variant="cta" label="Quero saber qual combina comigo" params={whatsappParams} className="text-lg px-8 py-4" /></div>
      </div>
    </section>

    <section className="section-padding">
      <div className="container-editorial max-w-3xl"><FAQSection faqs={faqs} /></div>
    </section>
      <BrasilPortfolioSpotlight />

    <Footer />
  </div>
);

export default CarnavalAndes2027;
