import { describe, it, expect } from "vitest";
import { buildWhatsAppMessage } from "@/lib/types";
describe("mensagem WhatsApp de grupos", () => {
  it("fala de viagem em grupo, não de roteiro sob medida", () => {
    const m = buildWhatsAppMessage({ type: "Grupo" });
    expect(m).toContain("viagem em grupo com guia brasileiro");
    expect(m).not.toContain("sob medida");
  });
});
