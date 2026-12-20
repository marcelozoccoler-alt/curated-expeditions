import { useParams } from "react-router-dom";
import { GRUPOS_LOTE } from "@/lib/gruposLote";
import GrupoGuiaPage from "@/components/GrupoGuiaPage";
import NotFound from "@/pages/NotFound";

const GrupoLotePage = () => {
  const { "*": slug } = useParams();
  const group = GRUPOS_LOTE.find((item) => item.slug === slug);

  return group ? <GrupoGuiaPage g={group} /> : <NotFound />;
};

export default GrupoLotePage;
