import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

/** Espera ou falha no carregamento dos dados do portfólio de hotéis. */
export const HotelDataStatus = ({ error, onRetry }: { error: boolean; onRetry: () => void }) => (
  <>
    <Header />
    <main className="min-h-screen">
      <div className={`flex min-h-[480px] items-center justify-center bg-navy text-white ${error ? "" : "animate-pulse"}`}>
        {error ? (
          <div role="alert" className="px-6 text-center">
            <p className="font-serif text-2xl">Não foi possível carregar os hotéis agora.</p>
            <button type="button" onClick={onRetry} className="mt-4 rounded-full border border-white/60 px-5 py-2 text-sm font-semibold hover:bg-white/10">Tentar novamente</button>
          </div>
        ) : <span role="status" className="sr-only">Carregando</span>}
      </div>
    </main>
    <Footer />
  </>
);
