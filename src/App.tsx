import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useParams } from "react-router-dom";
import Index from "./pages/Index";
import Destinos from "./pages/Destinos";
import DestinoDetail from "./pages/DestinoDetail";
import Hospedagens from "./pages/Hospedagens";
import HospedagemDetail from "./pages/HospedagemDetail";
import Experiencias from "./pages/Experiencias";
import ExperienciaTag from "./pages/ExperienciaTag";
import Sobre from "./pages/Sobre";
import Contato from "./pages/Contato";
import PerguntasFrequentes from "./pages/PerguntasFrequentes";
import FaqTema from "./pages/FaqTema";
import QuantoCusta from "./pages/QuantoCusta";
import ViagemHub from "./pages/ViagemHub";
import LivroAutoral from "./pages/LivroAutoral";
import ViagemCidade from "./pages/ViagemCidade";
import ViagemParis from "./pages/ViagemParis";
import CreateSignature from "./pages/CreateSignature";
import GrupoLaponiaCirculoPolar2027 from "./pages/GrupoLaponiaCirculoPolar2027";
import GrupoLaponiaNatalReveillon2027 from "./pages/GrupoLaponiaNatalReveillon2027";

import QuantoCustaDestino from "./pages/QuantoCustaDestino";
import Depoimentos from "./pages/Depoimentos";
import Regiao from "./pages/Regiao";
import GrupoMarrocos2026 from "./pages/GrupoMarrocos2026";
import GrupoMarrocosMaio2027 from "./pages/GrupoMarrocosMaio2027";
import GrupoGrecia2026 from "./pages/GrupoGrecia2026";
import GrupoPatagoniaChilena2026 from "./pages/GrupoPatagoniaChilena2026";
import GrupoEquadorGalapagos2026 from "./pages/GrupoEquadorGalapagos2026";
import GrupoTailandia2026 from "./pages/GrupoTailandia2026";
import GrupoCroaciaBalcas2026 from "./pages/GrupoCroaciaBalcas2026";
import GrupoAfricaDoSul2026 from "./pages/GrupoAfricaDoSul2026";
import GrupoEgito2026 from "./pages/GrupoEgito2026";
import GrupoIslandia2026 from "./pages/GrupoIslandia2026";
import GrupoCoreiaJapao2026 from "./pages/GrupoCoreiaJapao2026";
import GrupoSulItalia2026 from "./pages/GrupoSulItalia2026";
import GrupoJordania2026 from "./pages/GrupoJordania2026";
import GrupoNepalButao2027 from "./pages/GrupoNepalButao2027";
import GrupoVietnaLaosCamboja2027 from "./pages/GrupoVietnaLaosCamboja2027";
import GrupoMexico2026 from "./pages/GrupoMexico2026";
import GrupoAfricaDoSulReveillon2027 from "./pages/GrupoAfricaDoSulReveillon2027";
import GrupoAfricaDoSulReveillonCapeTown2027 from "./pages/GrupoAfricaDoSulReveillonCapeTown2027";
import GrupoTurquiaReveillon2027 from "./pages/GrupoTurquiaReveillon2027";
import GrupoAfricaDoSulPrimavera2026 from "./pages/GrupoAfricaDoSulPrimavera2026";
import GrupoTurquia2026 from "./pages/GrupoTurquia2026";
import GrupoColombia2026 from "./pages/GrupoColombia2026";
import GrupoBenelux2026 from "./pages/GrupoBenelux2026";
import GrupoBalcasAutenticos2026 from "./pages/GrupoBalcasAutenticos2026";
import GrupoAfricaDoSulOutubro2026 from "./pages/GrupoAfricaDoSulOutubro2026";
import GrupoPortugalAldeias2026 from "./pages/GrupoPortugalAldeias2026";
import GrupoSulItaliaOutubro2026 from "./pages/GrupoSulItaliaOutubro2026";
import GrupoChina2026 from "./pages/GrupoChina2026";
import GrupoSuicaNorteItalia2026 from "./pages/GrupoSuicaNorteItalia2026";
import GrupoPortugalNorteSul2026 from "./pages/GrupoPortugalNorteSul2026";
import GrupoChileCarreteraAustral2026 from "./pages/GrupoChileCarreteraAustral2026";
import GrupoEuropaLesteTurquia2026 from "./pages/GrupoEuropaLesteTurquia2026";
import GrupoEquadorGalapagosCarnaval2027 from "./pages/GrupoEquadorGalapagosCarnaval2027";
import GrupoIndiaSriLankaHoli2027 from "./pages/GrupoIndiaSriLankaHoli2027";
import GrupoCoreiaJapaoCerejeiras2027 from "./pages/GrupoCoreiaJapaoCerejeiras2027";
import GrupoChinaPrimavera2027 from "./pages/GrupoChinaPrimavera2027";
import GrupoLagosChilenos2027 from "./pages/GrupoLagosChilenos2027";
import GrupoTunisia2027 from "./pages/GrupoTunisia2027";
import GrupoTunisiaJunho2027 from "./pages/GrupoTunisiaJunho2027";
import GrupoCarreteraAustralAbril2027 from "./pages/GrupoCarreteraAustralAbril2027";
import GrupoCaucaso07Junho2027 from "./pages/GrupoCaucaso07Junho2027";
import GrupoCaucaso21Junho2027 from "./pages/GrupoCaucaso21Junho2027";
import GrupoSulItaliaJunho2027 from "./pages/GrupoSulItaliaJunho2027";
import GrupoLagosChilenosJulho2027 from "./pages/GrupoLagosChilenosJulho2027";
import GrupoSulItaliaMaio2027 from "./pages/GrupoSulItaliaMaio2027";
import GrupoSulItalia31Maio2027 from "./pages/GrupoSulItalia31Maio2027";
import GrupoSulItalia07Junho2027 from "./pages/GrupoSulItalia07Junho2027";
import GrupoSulItalia14Junho2027 from "./pages/GrupoSulItalia14Junho2027";
import GrupoLagosChilenosMaio2027 from "./pages/GrupoLagosChilenosMaio2027";
import GrupoLagosChilenosJunho2027 from "./pages/GrupoLagosChilenosJunho2027";
import GrupoCroaciaBosniaMontenegro2027 from "./pages/GrupoCroaciaBosniaMontenegro2027";
import GrupoSiciliaMalta2027 from "./pages/GrupoSiciliaMalta2027";
import GrupoBaltico2027 from "./pages/GrupoBaltico2027";
import GrupoEscandinaviaMaio2027 from "./pages/GrupoEscandinaviaMaio2027";
import GrupoPoloniaTchequia2027 from "./pages/GrupoPoloniaTchequia2027";
import GrupoSuicaCarnaval2027 from "./pages/GrupoSuicaCarnaval2027";
import GrupoMendozaReveillon29Dezembro from "./pages/GrupoMendozaReveillon29Dezembro";
import GrupoMendozaReveillon30Dezembro from "./pages/GrupoMendozaReveillon30Dezembro";
import GrupoTurquiaJunho2027 from "./pages/GrupoTurquiaJunho2027";
import GrupoPortugalMaio2027 from "./pages/GrupoPortugalMaio2027";
import GrupoAfricaDoSulCarnaval2027 from "./pages/GrupoAfricaDoSulCarnaval2027";
import GrupoMendozaCarnaval2027 from "./pages/GrupoMendozaCarnaval2027";
import GrupoSulItaliaAbril2027 from "./pages/GrupoSulItaliaAbril2027";
import GrupoLagosChilenosAbril2027 from "./pages/GrupoLagosChilenosAbril2027";
import GrupoEscandinaviaAbril2027 from "./pages/GrupoEscandinaviaAbril2027";
import GrupoSiciliaMaltaMaio2027 from "./pages/GrupoSiciliaMaltaMaio2027";
import GrupoTurquiaMaio2027 from "./pages/GrupoTurquiaMaio2027";
import GrupoCaucasoMaio2027 from "./pages/GrupoCaucasoMaio2027";
import GrupoAfricaDoSulMaio2027 from "./pages/GrupoAfricaDoSulMaio2027";
import GrupoChinaCoreia2027 from "./pages/GrupoChinaCoreia2027";
import GrupoGuiaPage from "./components/GrupoGuiaPage";
import { GRUPOS_LOTE } from "./lib/gruposLote";
import GrupoEscandinavia2027 from "./pages/GrupoEscandinavia2027";
import GrupoIlhaPascoa2027 from "./pages/GrupoIlhaPascoa2027";
import GrupoSingapuraTailandia2027 from "./pages/GrupoSingapuraTailandia2027";
import GrupoEgitoAbril2027 from "./pages/GrupoEgitoAbril2027";
import BrasilEstados from "./pages/BrasilEstados";
const RoteirosBrasil = lazy(() => import("./pages/RoteirosBrasil"));
const RoteirosBrasilLugar = lazy(() => import("./pages/RoteirosBrasilLugar"));
import BrasilEstado from "./pages/BrasilEstado";
import Incoming from "./pages/Incoming";
// Legacy /:lang/incoming/:slug pages redirect to the Brazil guides, which
// use the preferred layout and are translated in all four languages.
const IncomingDestinoRedirect = () => {
  const { lang, slug } = useParams<{ lang: string; slug: string }>();
  return <Navigate to={`/${lang}/brazil-guides/${slug}`} replace />;
};
import BrasilVivo from "./pages/BrasilVivo";
import BrasilAventura from "./pages/BrasilAventura";
import CrieSeuGrupo from "./pages/CrieSeuGrupo";
import EmbarqueComACreate from "./pages/EmbarqueComACreate";
import Diario from "./pages/Diario";
import DiarioPost from "./pages/DiarioPost";
import DiarioCategoria from "./pages/DiarioCategoria";
import GuiasBrasil from "./pages/GuiasBrasil";
import GuiaBrasil from "./pages/GuiaBrasil";

import Pacote from "./pages/Pacote";
import BrazilPackage from "./pages/BrazilPackage";
import Auth from "./pages/Auth";
import AdminSeo from "./pages/AdminSeo";
import AdminPrecos from "./pages/AdminPrecos";

import AdminWhatsApp from "./pages/AdminWhatsApp";
import AdminLeads from "./pages/AdminLeads";
import { WhatsAppLeadGate } from "./components/WhatsAppLeadGate";
import Guia, { GuiasIndex } from "./pages/Guia";
import RoteiroSobMedida from "./pages/RoteiroSobMedida";
import CrieSuaViagem from "./pages/CrieSuaViagem";
import BrasilLanding from "./pages/BrasilLanding";
import GruposGuiaBrasileiro from "./pages/GruposGuiaBrasileiro";
import GruposGuiaLocal from "./pages/GruposGuiaLocal";
import GrupoGuiaLocal from "./pages/GrupoGuiaLocal";

import LuaDeMelPersonalizada from "./pages/LuaDeMelPersonalizada";
import CruzeirosFluviais from "./pages/CruzeirosFluviais";
import CruzeiroFluvial from "./pages/CruzeiroFluvial";


import ScrollToTop from "./components/ScrollToTop";
import ShareTripFloating from "./components/ShareTripFloating";
import GrupoPdfButton from "./components/GrupoPdfButton";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <WhatsAppLeadGate />
        <ScrollToTop />
        <ShareTripFloating />
        <GrupoPdfButton />
        <Routes>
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
            <Route path="/grupos/sul-italia-19-abril-2027" element={<GrupoSulItaliaAbril2027 />} />
            <Route path="/grupos/lagos-chilenos-abril-2027" element={<GrupoLagosChilenosAbril2027 />} />
            <Route path="/grupos/escandinavia-abril-2027" element={<GrupoEscandinaviaAbril2027 />} />
            <Route path="/grupos/sicilia-malta-maio-2027" element={<GrupoSiciliaMaltaMaio2027 />} />
            <Route path="/grupos/turquia-maio-2027" element={<GrupoTurquiaMaio2027 />} />
            <Route path="/grupos/caucaso-maio-2027" element={<GrupoCaucasoMaio2027 />} />
            <Route path="/grupos/africa-do-sul-maio-2027" element={<GrupoAfricaDoSulMaio2027 />} />
            <Route path="/grupos/china-coreia-junho-2027" element={<GrupoChinaCoreia2027 />} />
            {GRUPOS_LOTE.map((g) => <Route key={g.slug} path={`/grupos/${g.slug}`} element={<GrupoGuiaPage g={g} />} />)}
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
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
