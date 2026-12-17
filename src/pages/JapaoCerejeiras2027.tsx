import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Check, Flower2, Hotel, MapPin, TrainFront, Users } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { SEO } from "@/components/SEO";
import { FAQSection } from "@/components/FAQSection";
import { CONTACT } from "@/lib/types";
import { GRUPOS_JAPAO_SAKURA_2027 } from "@/lib/gruposJapaoSakura2027";
import heroImg from "@/assets/destinations/asia-japao.jpg";

const CANONICAL = "/japao-cerejeiras-2027";
const whatsappParams = { type: "Roteiro" as const, name: "Grupos Japão Cerejeiras 2027 — comparar Sakura I e Sakura III" };

const details = {
  "japao-sakura-03-abril-2027": {
    kicker: "A jornada mais completa",
    forWho: "Para quem quer incluir a emoção de Hiroshima, o torii sobre as águas de Miyajima e uma cerimônia tradicional do chá.",
    points: ["12 dias e 11 noites, de Tóquio a Osaka", "Hiroshima e Miyajima em trem-bala", "Cerimônia do chá em Quioto", "18 refeições incluídas"],
  },
  "japao-sakura-07-abril-2027": {
    kicker: "O essencial do Japão em 11 dias",
    forWho: "Para quem prefere começar por Osaka e combinar cidades vibrantes, castelos, jardins e a atmosfera dos Alpes Japoneses.",
    points: ["11 dias e 10 noites, de Osaka a Tóquio", "Kanazawa, Shirakawago e Takayama", "Castelos de Osaka e Matsumoto", "17 refeições incluídas"],
  },
} as const;

const common = [
  { icon: Hotel, text: "Hotéis 4 estrelas previstos ou similares, com café da manhã" },
  { icon: TrainFront, text: "Percursos de trem-bala e trem expresso em classe turística" },
  { icon: Users, text: "Acompanhamento de guia durante o circuito e guias locais em espanhol" },
  { icon: Check, text: "Ônibus de turismo, visitas e entradas previstas no roteiro" },
];

const faqs = [
  { q: "Qual a principal diferença entre Sakura I e Sakura III?", a: "Sakura I dura 12 dias, começa em Tóquio e inclui Hiroshima, Miyajima e cerimônia do chá. Sakura III dura 11 dias, começa em Osaka e tem valor menor, mantendo Quioto, Kanazawa, Shirakawago, Takayama, Monte Fuji e Tóquio." },
  { q: "Os valores incluem passagem aérea?", a: "Não. Os valores publicados são somente da parte terrestre, por pessoa, acrescidos de IOF. A Create Travel pode cotar a passagem aérea separadamente conforme sua cidade de origem e preferências de voo." },
  { q: "As cerejeiras estarão floridas?", a: "As datas foram escolhidas para a temporada das cerejeiras, mas a florada depende do clima de cada ano e pode estar no início, no auge ou no final em cada cidade. A visibilidade do Monte Fuji também depende das condições meteorológicas." },
  { q: "Os grupos já estão confirmados?", a: "As reservas estão abertas. Os circuitos são exclusivos e previstos com um mínimo de 20 participantes; fale com a Create Travel para confirmar a formação e a disponibilidade da saída escolhida." },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Grupos Japão Cerejeiras 2027 — Create Travel",
  itemListElement: GRUPOS_JAPAO_SAKURA_2027.map((g, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: g.title,
    url: `${CONTACT.domain}/grupos/${g.slug}`,
  })),
};

const JapaoCerejeiras2027 = () => (
  <div className="min-h-screen">
    <SEO
      title="Japão Cerejeiras 2027: Dois Grupos em Abril | Create Travel"
      description="Compare dois grupos pelo Japão na temporada das cerejeiras: 03–14/04 com Hiroshima e Miyajima ou 07–17/04 de Osaka a Tóquio. Parte terrestre."
      canonicalPath={CANONICAL}
      ogImage={heroImg}
      jsonLd={jsonLd}
      keywords="Japão cerejeiras 2027, grupo Japão sakura, viagem Japão abril 2027, Hiroshima Miyajima, Osaka Quioto Tóquio"
    />
    <Header />
    <WhatsAppButton variant="float" params={whatsappParams} />

    <section className="relative min-h-[82vh] flex items-center overflow-hidden">
      <img src={heroImg} alt="Pagode Chureito e Monte Fuji entre cerejeiras em flor" className="absolute inset-0 w-full h-full object-cover" width={1264} height={848} {...{ fetchpriority: "high" }} />
      <div className="absolute inset-0 hero-overlay" />
      <div className="container-editorial relative z-10 py-32">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/90 text-navy text-xs font-semibold uppercase tracking-wider mb-6"><Flower2 size={15} /> Abril 2027 · Duas saídas</div>
          <h1 className="heading-hero text-white mb-6">Japão na temporada das cerejeiras</h1>
          <p className="text-xl md:text-2xl text-white/90 font-light mb-8">Duas jornadas entre templos, jardins, castelos e paisagens da primavera japonesa. Você escolhe o ritmo; a Create Travel cuida dos detalhes.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#roteiros" className="btn-primary">Comparar os dois roteiros <ArrowRight size={18} /></a>
            <WhatsAppButton variant="cta" label="Quero ajuda para escolher" params={whatsappParams} />
          </div>
        </div>
      </div>
    </section>

    <div className="bg-gold text-navy">
      <div className="container-editorial py-4 text-center text-sm font-medium">Valores da parte terrestre · Aéreo internacional não incluído · IOF à parte</div>
    </div>

    <section id="roteiros" className="section-padding">
      <div className="container-editorial">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-caption text-gold mb-4">Escolha sua jornada</p>
          <h2 className="heading-section text-foreground mb-4">Dois jeitos de viver a sakura</h2>
          <p className="text-muted-foreground">Os dois roteiros passam por Quioto, Kanazawa, Shirakawago, Takayama, Matsumoto, Monte Fuji e Tóquio. As diferenças estão no início da viagem, na duração e nas experiências incluídas.</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-8">
          {GRUPOS_JAPAO_SAKURA_2027.map((g) => {
            const detail = details[g.slug as keyof typeof details];
            const doublePrice = g.prices[g.priceLabels?.indexOf("Apto duplo") ?? 0];
            return (
              <article key={g.slug} className="bg-card border border-border rounded-xl overflow-hidden shadow-card flex flex-col">
                <img src={g.img} alt={g.alt} className="w-full h-72 object-cover" width={1264} height={848} loading="lazy" />
                <div className="p-8 flex flex-col flex-1">
                  <p className="text-caption text-gold mb-2">{detail.kicker}</p>
                  <h3 className="font-serif text-3xl font-semibold text-foreground mb-2">{g.title}</h3>
                  <p className="flex items-center gap-2 text-sm text-muted-foreground mb-5"><Calendar size={16} className="text-gold" /> {g.dates}</p>
                  <p className="text-foreground/85 leading-relaxed mb-5">{detail.forWho}</p>
                  <ul className="space-y-3 mb-6">
                    {detail.points.map((point) => <li key={point} className="flex gap-2 text-sm"><Check className="text-emerald flex-shrink-0 mt-0.5" size={17} /><span>{point}</span></li>)}
                  </ul>
                  <div className="mt-auto border-t border-border pt-5 mb-6">
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">Parte terrestre · por pessoa em apto duplo</p>
                    <p className="font-serif text-3xl font-semibold text-navy mt-1">A partir de {g.sym} {doublePrice[0]}</p>
                    <p className="text-xs text-muted-foreground mt-1">+ IOF · aéreo internacional não incluído</p>
                  </div>
                  <Link to={`/grupos/${g.slug}`} className="btn-primary self-start">Ver roteiro completo <ArrowRight size={18} /></Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>

    <section className="section-padding bg-muted">
      <div className="container-editorial">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-caption text-gold mb-4">Presente nos dois roteiros</p>
          <h2 className="heading-section text-foreground">Conforto para aproveitar cada descoberta</h2>
        </div>
        <div className="grid sm:grid-cols-2 gap-5 max-w-5xl mx-auto">
          {common.map(({ icon: Icon, text }) => <div key={text} className="bg-card border border-border rounded-xl p-6 flex gap-4"><Icon className="text-gold flex-shrink-0" size={23} /><p>{text}</p></div>)}
        </div>
        <p className="text-center text-sm text-muted-foreground mt-8 max-w-3xl mx-auto">Circuitos exclusivos previstos com um mínimo de 20 participantes. Consulte a formação do grupo e a disponibilidade antes da reserva.</p>
      </div>
    </section>

    <section className="section-padding bg-navy text-white">
      <div className="container-editorial grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <p className="text-caption text-gold mb-4">Uma estação, muitas paisagens</p>
          <h2 className="heading-section mb-6">A primavera como cenário, o Japão como protagonista</h2>
          <p className="text-white/80 leading-relaxed">Entre um templo e outro, as cerejeiras aparecem em parques, margens de canais, castelos e jardins. A viagem foi desenhada para a época prevista da florada, sem transformar um fenômeno natural em promessa: cada cidade pode revelar uma fase diferente da sakura.</p>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-xl p-8">
          <MapPin className="text-gold mb-4" size={28} />
          <h3 className="font-serif text-2xl mb-4">Precisa de ajuda para decidir?</h3>
          <p className="text-white/75 mb-6">Conte o que você não quer deixar de ver. Nossa curadoria compara os dois roteiros e também cota o aéreo separadamente para a sua cidade de origem.</p>
          <WhatsAppButton variant="cta" label="Comparar com um consultor" params={whatsappParams} />
        </div>
      </div>
    </section>

    <section className="section-padding">
      <div className="container-editorial max-w-3xl"><FAQSection faqs={faqs} /></div>
    </section>
    <Footer />
  </div>
);

export default JapaoCerejeiras2027;
