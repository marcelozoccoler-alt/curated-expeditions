export * from "./hoteisLuxoContent";

const PHOTO_ASSETS = import.meta.glob<{ url: string }>("@/assets/hoteis-luxo/*.asset.json", { eager: true, import: "default" });
/** URL da foto oficial do hotel, pelo nome do arquivo registrado nos dados; null quando não há foto. */
export const hotelPhotoUrl = (file?: string): string | null => {
  if (!file) return null;
  const hit = Object.entries(PHOTO_ASSETS).find(([k]) => k.endsWith(`/${file}.asset.json`));
  return hit?.[1].url ?? null;
};

