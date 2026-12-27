import { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import { Header } from "@/components/Header";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { companyYears } from "@/lib/company";

const HomeBelowFold = lazy(() => import("@/components/HomeBelowFold"));

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <WhatsAppButton variant="float" />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <picture>
            <source srcSet="/hero-amazon-800.webp 800w, /hero-amazon-1600.webp 1600w" sizes="100vw" type="image/webp" />
            <img
              src="/hero-amazon-1600.webp"
              alt="Paisagem amazônica ao amanhecer"
              width={1920}
              height={1088}
              className="w-full h-full object-cover"
              loading="eager"
              {...{ fetchpriority: "high" }}
            />
          </picture>
          <div className="absolute inset-0 hero-overlay" />
        </div>

        <div className="container-editorial relative z-10 text-center">
          <div
            className="max-w-4xl mx-auto"
          >
            <div className="gold-line mx-auto mb-8" />
            <h1 className="heading-hero text-white mb-6">
              Create Travel — Viagens Sob Medida e Grupos com Guia Brasileiro
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-4 max-w-2xl mx-auto font-light">
              Roteiros sob medida com curadoria autoral. Experiências autênticas, exclusivas e com propósito — para quem busca profundidade.
            </p>
            <p className="text-sm md:text-base text-white/70 mb-10 max-w-2xl mx-auto font-light italic">
              Há {companyYears()} anos desenhando viagens personalizadas para África, Oriente Médio, Ásia, Oceania, Europa, América do Norte, América Central, América do Sul, Caribe e Antártida.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <WhatsAppButton
                variant="cta"
                label="Criar roteiro sob medida"
                className="text-lg px-8 py-4"
              />
              <Link
                to="/destinos"
                className="btn-outline border-white text-white hover:bg-white hover:text-navy text-lg px-8 py-4"
              >
                Explorar destinos
                <ArrowRight size={20} />
              </Link>
            </div>
            <Link to="/roteiros-brasil" className="mt-6 inline-flex items-center gap-2 text-white underline underline-offset-4 hover:text-gold-light transition-colors">
              Pacotes e roteiros pelo Brasil <ArrowRight size={18} />
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="motion-safe:animate-bounce w-6 h-10 rounded-full border-2 border-white/50 flex items-start justify-center p-2">
            <div className="w-1 h-2 bg-white/80 rounded-full" />
          </div>
        </div>

      </section>
      <Suspense fallback={null}>
        <HomeBelowFold />
      </Suspense>
    </div>
  );
};

export default Index;
