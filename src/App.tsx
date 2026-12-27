import { lazy, Suspense } from "react";
const Toaster = lazy(() => import("@/components/ui/toaster").then((module) => ({ default: module.Toaster })));
const Sonner = lazy(() => import("@/components/ui/sonner").then((module) => ({ default: module.Toaster })));
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useParams } from "react-router-dom";
import Index from "./pages/Index";
const Destinos = lazy(() => import("./pages/Destinos"));
const DestinoDetail = lazy(() => import("./pages/DestinoDetail"));
const Hospedagens = lazy(() => import("./pages/Hospedagens"));
const HospedagemDetail = lazy(() => import("./pages/HospedagemDetail"));
const Experiencias = lazy(() => import("./pages/Experiencias"));
const ExperienciaTag = lazy(() => import("./pages/ExperienciaTag"));
const Sobre = lazy(() => import("./pages/Sobre"));
const Contato = lazy(() => import("./pages/Contato"));
const PerguntasFrequentes = lazy(() => import("./pages/PerguntasFrequentes"));
const FaqTema = lazy(() => import("./pages/FaqTema"));
const QuantoCusta = lazy(() => import("./pages/QuantoCusta"));
const ViagemHub = lazy(() => import("./pages/ViagemHub"));
const LivroAutoral = lazy(() => import("./pages/LivroAutoral"));
const ViagemCidade = lazy(() => import("./pages/ViagemCidade"));
const ViagemParis = lazy(() => import("./pages/ViagemParis"));
const CreateSignature = lazy(() => import("./pages/CreateSignature"));
const GrupoLaponiaCirculoPolar2027 = lazy(() => import("./pages/GrupoLaponiaCirculoPolar2027"));
const GrupoLaponiaNatalReveillon2027 = lazy(() => import("./pages/GrupoLaponiaNatalReveillon2027"));

const QuantoCustaDestino = lazy(() => import("./pages/QuantoCustaDestino"));
const Depoimentos = lazy(() => import("./pages/Depoimentos"));
const Regiao = lazy(() => import("./pages/Regiao"));
const GrupoMarrocos2026 = lazy(() => import("./pages/GrupoMarrocos2026"));
const GrupoMarrocosMaio2027 = lazy(() => import("./pages/GrupoMarrocosMaio2027"));
const GrupoGrecia2026 = lazy(() => import("./pages/GrupoGrecia2026"));
const GrupoPatagoniaChilena2026 = lazy(() => import("./pages/GrupoPatagoniaChilena2026"));
const GrupoEquadorGalapagos2026 = lazy(() => import("./pages/GrupoEquadorGalapagos2026"));
const GrupoTailandia2026 = lazy(() => import("./pages/GrupoTailandia2026"));
const GrupoCroaciaBalcas2026 = lazy(() => import("./pages/GrupoCroaciaBalcas2026"));
const GrupoAfricaDoSul2026 = lazy(() => import("./pages/GrupoAfricaDoSul2026"));
const GrupoEgito2026 = lazy(() => import("./pages/GrupoEgito2026"));
const GrupoIslandia2026 = lazy(() => import("./pages/GrupoIslandia2026"));
const GrupoCoreiaJapao2026 = lazy(() => import("./pages/GrupoCoreiaJapao2026"));
const GrupoSulItalia2026 = lazy(() => import("./pages/GrupoSulItalia2026"));
const GrupoJordania2026 = lazy(() => import("./pages/GrupoJordania2026"));
const GrupoNepalButao2027 = lazy(() => import("./pages/GrupoNepalButao2027"));
const GrupoVietnaLaosCamboja2027 = lazy(() => import("./pages/GrupoVietnaLaosCamboja2027"));
const GrupoMexico2026 = lazy(() => import("./pages/GrupoMexico2026"));
const GrupoAfricaDoSulReveillon2027 = lazy(() => import("./pages/GrupoAfricaDoSulReveillon2027"));
const GrupoAfricaDoSulReveillonCapeTown2027 = lazy(() => import("./pages/GrupoAfricaDoSulReveillonCapeTown2027"));
const GrupoTurquiaReveillon2027 = lazy(() => import("./pages/GrupoTurquiaReveillon2027"));
const GrupoAfricaDoSulPrimavera2026 = lazy(() => import("./pages/GrupoAfricaDoSulPrimavera2026"));
const GrupoTurquia2026 = lazy(() => import("./pages/GrupoTurquia2026"));
const GrupoColombia2026 = lazy(() => import("./pages/GrupoColombia2026"));
const GrupoBenelux2026 = lazy(() => import("./pages/GrupoBenelux2026"));
const GrupoBalcasAutenticos2026 = lazy(() => import("./pages/GrupoBalcasAutenticos2026"));
const GrupoAfricaDoSulOutubro2026 = lazy(() => import("./pages/GrupoAfricaDoSulOutubro2026"));
const GrupoPortugalAldeias2026 = lazy(() => import("./pages/GrupoPortugalAldeias2026"));
const GrupoSulItaliaOutubro2026 = lazy(() => import("./pages/GrupoSulItaliaOutubro2026"));
const GrupoChina2026 = lazy(() => import("./pages/GrupoChina2026"));
const GrupoSuicaNorteItalia2026 = lazy(() => import("./pages/GrupoSuicaNorteItalia2026"));
const GrupoPortugalNorteSul2026 = lazy(() => import("./pages/GrupoPortugalNorteSul2026"));
const GrupoChileCarreteraAustral2026 = lazy(() => import("./pages/GrupoChileCarreteraAustral2026"));
const GrupoEuropaLesteTurquia2026 = lazy(() => import("./pages/GrupoEuropaLesteTurquia2026"));
const GrupoEquadorGalapagosCarnaval2027 = lazy(() => import("./pages/GrupoEquadorGalapagosCarnaval2027"));
const GrupoIndiaSriLankaHoli2027 = lazy(() => import("./pages/GrupoIndiaSriLankaHoli2027"));
const GrupoCoreiaJapaoCerejeiras2027 = lazy(() => import("./pages/GrupoCoreiaJapaoCerejeiras2027"));
const GrupoChinaPrimavera2027 = lazy(() => import("./pages/GrupoChinaPrimavera2027"));
const GrupoLagosChilenos2027 = lazy(() => import("./pages/GrupoLagosChilenos2027"));
const GrupoTunisia2027 = lazy(() => import("./pages/GrupoTunisia2027"));
const GrupoTunisiaJunho2027 = lazy(() => import("./pages/GrupoTunisiaJunho2027"));
const GrupoCarreteraAustralAbril2027 = lazy(() => import("./pages/GrupoCarreteraAustralAbril2027"));
const GrupoCaucaso07Junho2027 = lazy(() => import("./pages/GrupoCaucaso07Junho2027"));
const GrupoCaucaso21Junho2027 = lazy(() => import("./pages/GrupoCaucaso21Junho2027"));
const GrupoSulItaliaJunho2027 = lazy(() => import("./pages/GrupoSulItaliaJunho2027"));
const GrupoLagosChilenosJulho2027 = lazy(() => import("./pages/GrupoLagosChilenosJulho2027"));
const GrupoSulItaliaMaio2027 = lazy(() => import("./pages/GrupoSulItaliaMaio2027"));
const GrupoSulItalia31Maio2027 = lazy(() => import("./pages/GrupoSulItalia31Maio2027"));
const GrupoSulItalia07Junho2027 = lazy(() => import("./pages/GrupoSulItalia07Junho2027"));
const GrupoSulItalia14Junho2027 = lazy(() => import("./pages/GrupoSulItalia14Junho2027"));
const GrupoLagosChilenosMaio2027 = lazy(() => import("./pages/GrupoLagosChilenosMaio2027"));
const GrupoLagosChilenosJunho2027 = lazy(() => import("./pages/GrupoLagosChilenosJunho2027"));
const GrupoCroaciaBosniaMontenegro2027 = lazy(() => import("./pages/GrupoCroaciaBosniaMontenegro2027"));
const GrupoSiciliaMalta2027 = lazy(() => import("./pages/GrupoSiciliaMalta2027"));
const GrupoBaltico2027 = lazy(() => import("./pages/GrupoBaltico2027"));
const GrupoEscandinaviaMaio2027 = lazy(() => import("./pages/GrupoEscandinaviaMaio2027"));
const GrupoPoloniaTchequia2027 = lazy(() => import("./pages/GrupoPoloniaTchequia2027"));
const GrupoSuicaCarnaval2027 = lazy(() => import("./pages/GrupoSuicaCarnaval2027"));
const GrupoMendozaReveillon29Dezembro = lazy(() => import("./pages/GrupoMendozaReveillon29Dezembro"));
const GrupoMendozaReveillon30Dezembro = lazy(() => import("./pages/GrupoMendozaReveillon30Dezembro"));
const GrupoTurquiaJunho2027 = lazy(() => import("./pages/GrupoTurquiaJunho2027"));
const GrupoPortugalMaio2027 = lazy(() => import("./pages/GrupoPortugalMaio2027"));
const GrupoAfricaDoSulCarnaval2027 = lazy(() => import("./pages/GrupoAfricaDoSulCarnaval2027"));
const GrupoMendozaCarnaval2027 = lazy(() => import("./pages/GrupoMendozaCarnaval2027"));
const GrupoMendozaCarnaval06Fev2027 = lazy(() => import("./pages/GrupoMendozaCarnaval06Fev2027"));
const CarnavalAndes2027 = lazy(() => import("./pages/CarnavalAndes2027"));
const JapaoCerejeiras2027 = lazy(() => import("./pages/JapaoCerejeiras2027"));
const GrupoSulItaliaAbril2027 = lazy(() => import("./pages/GrupoSulItaliaAbril2027"));
const GrupoLagosChilenosAbril2027 = lazy(() => import("./pages/GrupoLagosChilenosAbril2027"));
const GrupoEscandinaviaAbril2027 = lazy(() => import("./pages/GrupoEscandinaviaAbril2027"));
const GrupoSiciliaMaltaMaio2027 = lazy(() => import("./pages/GrupoSiciliaMaltaMaio2027"));
const GrupoTurquiaMaio2027 = lazy(() => import("./pages/GrupoTurquiaMaio2027"));
const GrupoCaucasoMaio2027 = lazy(() => import("./pages/GrupoCaucasoMaio2027"));
const GrupoAfricaDoSulMaio2027 = lazy(() => import("./pages/GrupoAfricaDoSulMaio2027"));
const GrupoChinaCoreia2027 = lazy(() => import("./pages/GrupoChinaCoreia2027"));
const GrupoLotePage = lazy(() => import("./components/GrupoLotePage"));
const GrupoEscandinavia2027 = lazy(() => import("./pages/GrupoEscandinavia2027"));
const GrupoIlhaPascoa2027 = lazy(() => import("./pages/GrupoIlhaPascoa2027"));
const GrupoSingapuraTailandia2027 = lazy(() => import("./pages/GrupoSingapuraTailandia2027"));
const GrupoEgitoAbril2027 = lazy(() => import("./pages/GrupoEgitoAbril2027"));
const BrasilEstados = lazy(() => import("./pages/BrasilEstados"));
const RoteirosBrasil = lazy(() => import("./pages/RoteirosBrasil"));
const RoteirosBrasilLugar = lazy(() => import("./pages/RoteirosBrasilLugar"));
const HoteisLuxo = lazy(() => import("./pages/HoteisLuxo"));
const HotelLuxo = lazy(() => import("./pages/HotelLuxo"));
const BrasilEstado = lazy(() => import("./pages/BrasilEstado"));
const Incoming = lazy(() => import("./pages/Incoming"));
// Legacy /:lang/incoming/:slug pages redirect to the Brazil guides, which
// use the preferred layout and are translated in all four languages.
const IncomingDestinoRedirect = () => {
  const { lang, slug } = useParams<{ lang: string; slug: string }>();
  return <Navigate to={`/${lang}/brazil-guides/${slug}`} replace />;
};
const BrasilVivo = lazy(() => import("./pages/BrasilVivo"));
const BrasilAventura = lazy(() => import("./pages/BrasilAventura"));
const CrieSeuGrupo = lazy(() => import("./pages/CrieSeuGrupo"));
const EmbarqueComACreate = lazy(() => import("./pages/EmbarqueComACreate"));
const Diario = lazy(() => import("./pages/Diario"));
const DiarioPost = lazy(() => import("./pages/DiarioPost"));
const DiarioCategoria = lazy(() => import("./pages/DiarioCategoria"));
const GuiasBrasil = lazy(() => import("./pages/GuiasBrasil"));
const GuiaBrasil = lazy(() => import("./pages/GuiaBrasil"));

const Pacote = lazy(() => import("./pages/Pacote"));
const BrazilPackage = lazy(() => import("./pages/BrazilPackage"));
const Auth = lazy(() => import("./pages/Auth"));
const AdminSeo = lazy(() => import("./pages/AdminSeo"));
const AdminPrecos = lazy(() => import("./pages/AdminPrecos"));

const AdminWhatsApp = lazy(() => import("./pages/AdminWhatsApp"));
const AdminLeads = lazy(() => import("./pages/AdminLeads"));
import { WhatsAppLeadGate } from "./components/WhatsAppLeadGate";
const Guia = lazy(() => import("./pages/Guia"));
const GuiasIndex = lazy(() => import("./pages/Guia").then((m) => ({ default: m.GuiasIndex })));
const RoteiroSobMedida = lazy(() => import("./pages/RoteiroSobMedida"));
const CrieSuaViagem = lazy(() => import("./pages/CrieSuaViagem"));
const BrasilLanding = lazy(() => import("./pages/BrasilLanding"));
const GruposGuiaBrasileiro = lazy(() => import("./pages/GruposGuiaBrasileiro"));
const GruposGuiaLocal = lazy(() => import("./pages/GruposGuiaLocal"));
const GrupoGuiaLocal = lazy(() => import("./pages/GrupoGuiaLocal"));

const LuaDeMelPersonalizada = lazy(() => import("./pages/LuaDeMelPersonalizada"));
const CruzeirosFluviais = lazy(() => import("./pages/CruzeirosFluviais"));
const CruzeiroFluvial = lazy(() => import("./pages/CruzeiroFluvial"));


import ScrollToTop from "./components/ScrollToTop";
import ShareTripFloating from "./components/ShareTripFloating";
import GrupoPdfButton from "./components/GrupoPdfButton";
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Suspense fallback={null}>
        <Toaster />
        <Sonner />
      </Suspense>
      <BrowserRouter>
        <WhatsAppLeadGate />
        <ScrollToTop />
        <ShareTripFloating />
        <GrupoPdfButton />
        <Suspense fallback={<div className="min-h-screen" />}><Routes>
          <Route path="/" element={<Index />} />
        <Route path="/destinos" element={<Destinos />} />
        <Route path="/destinos/*" element={<DestinoDetail />} />
        <Route path="/hospedagens" element={<Hospedagens />} />
        <Route path="/hospedagens/:slug" element={<HospedagemDetail />} />
        <Route path="/experiencias" element={<Experiencias />} />

        <Route path="/experiencias/:tagId" element={<ExperienciaTag />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/contato" element={<Contato />} />
        <Route path="/quanto-custa" element={<QuantoCusta />} />
        <Route path="/quanto-custa/:slug" element={<QuantoCustaDestino />} />
        <Route path="/livro-autoral" element={<LivroAutoral />} />
        <Route path="/viagem/capitais-imperiais-2026" element={<ViagemHub />} />
        <Route path="/viagem/capitais-imperiais-2026/:cidade" element={<ViagemCidade />} />
        <Route path="/viagem/paris-entre-amigas-2026" element={<ViagemParis />} />
        <Route path="/create-signature" element={<CreateSignature />} />
        <Route path="/perguntas-frequentes" element={<PerguntasFrequentes />} />

        <Route path="/perguntas-frequentes/:kind/:slug" element={<FaqTema />} />
        <Route path="/depoimentos" element={<Depoimentos />} />
        <Route path="/grupos/marrocos-2026" element={<GrupoMarrocos2026 />} />
        <Route path="/grupos/marrocos-maio-2027" element={<GrupoMarrocosMaio2027 />} />
        <Route path="/grupos/grecia-2026" element={<GrupoGrecia2026 />} />
        <Route path="/grupos/patagonia-chilena-2026" element={<GrupoPatagoniaChilena2026 />} />
        <Route path="/grupos/equador-galapagos-2026" element={<GrupoEquadorGalapagos2026 />} />
        <Route path="/grupos/tailandia-2026" element={<GrupoTailandia2026 />} />
        <Route path="/grupos/croacia-balcas-2026" element={<GrupoCroaciaBalcas2026 />} />
        <Route path="/grupos/africa-do-sul-2026" element={<GrupoAfricaDoSul2026 />} />
        <Route path="/grupos/egito-2026" element={<GrupoEgito2026 />} />
        <Route path="/grupos/islandia-2026" element={<GrupoIslandia2026 />} />
        <Route path="/grupos/coreia-japao-2026" element={<GrupoCoreiaJapao2026 />} />
        <Route path="/grupos/sul-italia-2026" element={<GrupoSulItalia2026 />} />
        <Route path="/grupos/jordania-2026" element={<GrupoJordania2026 />} />
        <Route path="/grupos/nepal-butao-2027" element={<GrupoNepalButao2027 />} />
        <Route path="/grupos/vietna-laos-camboja-2027" element={<GrupoVietnaLaosCamboja2027 />} />
        <Route path="/grupos/sicilia-malta-abril-2027" element={<GrupoSiciliaMalta2027 />} />
        <Route path="/grupos/baltico-maio-2027" element={<GrupoBaltico2027 />} />
        <Route path="/grupos/escandinavia-maio-2027" element={<GrupoEscandinaviaMaio2027 />} />
        <Route path="/grupos/polonia-tchequia-maio-2027" element={<GrupoPoloniaTchequia2027 />} />
        <Route path="/grupos/suica-carnaval-2027" element={<GrupoSuicaCarnaval2027 />} />
        <Route path="/grupos/mendoza-reveillon-29-dezembro-2026" element={<GrupoMendozaReveillon29Dezembro />} />
        <Route path="/grupos/mendoza-reveillon-30-dezembro-2026" element={<GrupoMendozaReveillon30Dezembro />} />
        <Route path="/grupos/turquia-junho-2027" element={<GrupoTurquiaJunho2027 />} />
        <Route path="/grupos/portugal-maio-2027" element={<GrupoPortugalMaio2027 />} />
        <Route path="/grupos/africa-do-sul-carnaval-2027" element={<GrupoAfricaDoSulCarnaval2027 />} />
            <Route path="/grupos/mendoza-carnaval-2027" element={<GrupoMendozaCarnaval2027 />} />
            <Route path="/grupos/mendoza-carnaval-06-fevereiro-2027" element={<GrupoMendozaCarnaval06Fev2027 />} />
            <Route path="/grupos/sul-italia-19-abril-2027" element={<GrupoSulItaliaAbril2027 />} />
            <Route path="/grupos/lagos-chilenos-abril-2027" element={<GrupoLagosChilenosAbril2027 />} />
            <Route path="/grupos/escandinavia-abril-2027" element={<GrupoEscandinaviaAbril2027 />} />
            <Route path="/grupos/sicilia-malta-maio-2027" element={<GrupoSiciliaMaltaMaio2027 />} />
            <Route path="/grupos/turquia-maio-2027" element={<GrupoTurquiaMaio2027 />} />
            <Route path="/grupos/caucaso-maio-2027" element={<GrupoCaucasoMaio2027 />} />
            <Route path="/grupos/africa-do-sul-maio-2027" element={<GrupoAfricaDoSulMaio2027 />} />
            <Route path="/grupos/china-coreia-junho-2027" element={<GrupoChinaCoreia2027 />} />
            <Route path="/grupos/*" element={<GrupoLotePage />} />
        <Route path="/grupos/mexico-2026" element={<GrupoMexico2026 />} />
        <Route path="/grupos/africa-do-sul-reveillon-2027" element={<GrupoAfricaDoSulReveillon2027 />} />
        <Route path="/grupos/africa-do-sul-reveillon-cape-town-2027" element={<GrupoAfricaDoSulReveillonCapeTown2027 />} />
        <Route path="/grupos/turquia-reveillon-2027" element={<GrupoTurquiaReveillon2027 />} />
        <Route path="/grupos/africa-do-sul-primavera-2026" element={<GrupoAfricaDoSulPrimavera2026 />} />
        <Route path="/grupos/turquia-2026" element={<GrupoTurquia2026 />} />
        <Route path="/grupos/colombia-2026" element={<GrupoColombia2026 />} />
        <Route path="/grupos/benelux-2026" element={<GrupoBenelux2026 />} />
        <Route path="/grupos/balcas-autenticos-2026" element={<GrupoBalcasAutenticos2026 />} />
        <Route path="/grupos/africa-do-sul-outubro-2026" element={<GrupoAfricaDoSulOutubro2026 />} />
        <Route path="/grupos/portugal-aldeias-historicas-2026" element={<GrupoPortugalAldeias2026 />} />
        <Route path="/grupos/sul-italia-outubro-2026" element={<GrupoSulItaliaOutubro2026 />} />
        <Route path="/grupos/china-2026" element={<GrupoChina2026 />} />
        <Route path="/grupos/suica-norte-italia-2026" element={<GrupoSuicaNorteItalia2026 />} />
        <Route path="/grupos/portugal-norte-sul-2026" element={<GrupoPortugalNorteSul2026 />} />
        <Route path="/grupos/chile-carretera-austral-2026" element={<GrupoChileCarreteraAustral2026 />} />
        <Route path="/grupos/europa-do-leste-turquia-2026" element={<GrupoEuropaLesteTurquia2026 />} />
        <Route path="/grupos/equador-galapagos-carnaval-2027" element={<GrupoEquadorGalapagosCarnaval2027 />} />
        <Route path="/grupos/india-sri-lanka-holi-2027" element={<GrupoIndiaSriLankaHoli2027 />} />
        <Route path="/grupos/coreia-japao-cerejeiras-2027" element={<GrupoCoreiaJapaoCerejeiras2027 />} />
        <Route path="/grupos/china-primavera-2027" element={<GrupoChinaPrimavera2027 />} />
        <Route path="/grupos/lagos-chilenos-carnaval-2027" element={<GrupoLagosChilenos2027 />} />
        <Route path="/grupos/tunisia-carnaval-2027" element={<GrupoTunisia2027 />} />
        <Route path="/grupos/tunisia-junho-2027" element={<GrupoTunisiaJunho2027 />} />
        <Route path="/grupos/carretera-austral-abril-2027" element={<GrupoCarreteraAustralAbril2027 />} />
        <Route path="/grupos/caucaso-07-junho-2027" element={<GrupoCaucaso07Junho2027 />} />
        <Route path="/grupos/caucaso-21-junho-2027" element={<GrupoCaucaso21Junho2027 />} />
        <Route path="/grupos/sul-italia-junho-2027" element={<GrupoSulItaliaJunho2027 />} />
        <Route path="/grupos/lagos-chilenos-julho-2027" element={<GrupoLagosChilenosJulho2027 />} />
        <Route path="/grupos/sul-italia-maio-2027" element={<GrupoSulItaliaMaio2027 />} />
        <Route path="/grupos/sul-italia-31-maio-2027" element={<GrupoSulItalia31Maio2027 />} />
        <Route path="/grupos/sul-italia-07-junho-2027" element={<GrupoSulItalia07Junho2027 />} />
        <Route path="/grupos/sul-italia-14-junho-2027" element={<GrupoSulItalia14Junho2027 />} />
        <Route path="/grupos/lagos-chilenos-maio-2027" element={<GrupoLagosChilenosMaio2027 />} />
        <Route path="/grupos/lagos-chilenos-junho-2027" element={<GrupoLagosChilenosJunho2027 />} />
        <Route path="/grupos/croacia-bosnia-montenegro-2027" element={<GrupoCroaciaBosniaMontenegro2027 />} />
        <Route path="/grupos/escandinavia-junho-2027" element={<GrupoEscandinavia2027 />} />
        <Route path="/grupos/ilha-de-pascoa-2027" element={<GrupoIlhaPascoa2027 />} />
        <Route path="/grupos/singapura-tailandia-2027" element={<GrupoSingapuraTailandia2027 />} />
        <Route path="/grupos/egito-abril-2027" element={<GrupoEgitoAbril2027 />} />
        <Route path="/grupos/laponia-circulo-polar-2027" element={<GrupoLaponiaCirculoPolar2027 />} />
        <Route path="/grupos/laponia-natal-reveillon-2027" element={<GrupoLaponiaNatalReveillon2027 />} />
          {/* Brasil hierarchical navigation — must come before /:regionSlug */}
          <Route path="/brasil-vivo" element={<BrasilVivo />} />
          <Route path="/:lang/brasil-vivo" element={<BrasilVivo />} />
          <Route path="/brasil-aventura" element={<BrasilAventura />} />
          <Route path="/:lang/brasil-aventura" element={<BrasilAventura />} />
          <Route path="/crie-seu-grupo" element={<CrieSeuGrupo />} />
          <Route path="/:lang/crie-seu-grupo" element={<CrieSeuGrupo />} />
          <Route path="/carnaval-2027" element={<CarnavalAndes2027 />} />
          <Route path="/embarque-com-a-create" element={<EmbarqueComACreate />} />
          <Route path="/:lang/embarque-com-a-create" element={<EmbarqueComACreate />} />
          <Route path="/diario" element={<Diario />} />
          <Route path="/diario/categoria/:slug" element={<DiarioCategoria />} />
          <Route path="/diario/:slug" element={<DiarioPost />} />

          {/* Guias autorais dos destinos do Brasil (PT + idiomas do Incoming) */}
          <Route path="/guias-brasil" element={<GuiasBrasil />} />
          <Route path="/guias-brasil/:slug" element={<GuiaBrasil />} />
          <Route path="/:lang/brazil-guides" element={<GuiasBrasil />} />
          <Route path="/:lang/brazil-guides/:slug" element={<GuiaBrasil />} />


          <Route path="/pacote/:slug" element={<Pacote />} />
          <Route path="/:lang/brazil-packages/:slug" element={<BrazilPackage />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/admin/seo" element={<AdminSeo />} />
          <Route path="/admin/whatsapp" element={<AdminWhatsApp />} />
          <Route path="/admin/precos" element={<AdminPrecos />} />
          <Route path="/admin/leads" element={<AdminLeads />} />

          <Route path="/guias" element={<GuiasIndex />} />
          <Route path="/guias/:slug" element={<Guia />} />

          
          <Route path="/roteiros-brasil" element={<Suspense fallback={<div className="min-h-screen" />}><RoteirosBrasil /></Suspense>} />
          <Route path="/roteiros-brasil/:slug" element={<Suspense fallback={<div className="min-h-screen" />}><RoteirosBrasilLugar /></Suspense>} />
          <Route path="/hoteis-de-luxo" element={<Suspense fallback={<div className="min-h-screen" />}><HoteisLuxo /></Suspense>} />
          <Route path="/hoteis-de-luxo/:slug" element={<Suspense fallback={<div className="min-h-screen" />}><HotelLuxo /></Suspense>} />
          <Route path="/brasil" element={<BrasilEstados />} />
          <Route path="/brasil/:estadoSlug" element={<BrasilEstado />} />
          {/* Multilingual incoming landing pages */}
          <Route path="/incoming" element={<Navigate to="/en/incoming" replace />} />
          <Route path="/:lang/incoming" element={<Incoming />} />
          <Route path="/:lang/incoming/:slug" element={<IncomingDestinoRedirect />} />
          <Route path="/en" element={<Incoming />} />
          <Route path="/es" element={<Incoming />} />
          <Route path="/it" element={<Incoming />} />
          <Route path="/de" element={<Incoming />} />
          <Route path="/ja" element={<Incoming />} />
          <Route path="/ko" element={<Incoming />} />
          <Route path="/zh" element={<Incoming />} />
          <Route path="/ar" element={<Incoming />} />
          <Route path="/he" element={<Incoming />} />
          {/* SEO short-URL regional landings — keep as last specific dynamic route before catch-all */}
          {/* SEO landings — high-intent commercial pages */}
          <Route path="/roteiro-sob-medida" element={<RoteiroSobMedida />} />
          <Route path="/crie-sua-viagem" element={<CrieSuaViagem />} />
          <Route path="/crie-sua-viagem/brasil/:slug" element={<BrasilLanding />} />
          <Route path="/:lang/plan-your-trip/:slug" element={<BrasilLanding multilingual />} />
          <Route path="/japao-cerejeiras-2027" element={<JapaoCerejeiras2027 />} />
          <Route path="/grupos-guia-brasileiro" element={<GruposGuiaBrasileiro />} />
          <Route path="/grupos-guia-local" element={<GruposGuiaLocal />} />
          <Route path="/grupos-guia-local/:slug" element={<GrupoGuiaLocal />} />

          <Route path="/lua-de-mel-personalizada" element={<LuaDeMelPersonalizada />} />
          <Route path="/cruzeiros-fluviais" element={<CruzeirosFluviais />} />
          <Route path="/cruzeiros-fluviais/:slug" element={<CruzeiroFluvial />} />
          {/* SEO short-URL regional landings — keep as last specific dynamic route before catch-all */}
          <Route path="/:regionSlug" element={<Regiao />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes></Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
