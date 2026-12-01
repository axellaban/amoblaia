import { describe, expect, it } from "vitest";
import { liveGrants } from "@/lib/commerce/grants";

// QA 2026-12-01 am: en /panel/creditos el paquete gratis de noviembre, vencido a las
// 00:00 del 1/12, seguía en «Saldo y movimientos» como «3 de 10 disponibles» al lado
// de un saldo que ya no lo contaba (15 contra 18 de la lista).
describe("liveGrants", () => {
  const now = Date.parse("2026-12-01T10:50:00Z");
  const grant = (id: string, expires_at: string | null, revoked = false) => ({ id, expires_at, revoked, remaining: 3, total: 10 });

  it("deja afuera los paquetes vencidos y los revocados", () => {
    const list = [
      grant("dic", "2027-01-01T03:00:00Z"),
      grant("nov", "2026-12-01T03:00:00Z"),
      grant("sin-vencimiento", null),
      grant("revocado", null, true),
    ];
    expect(liveGrants(list, now).map((g) => g.id)).toEqual(["dic", "sin-vencimiento"]);
  });

  it("un paquete que vence justo ahora ya no cuenta", () => {
    expect(liveGrants([grant("borde", new Date(now).toISOString())], now)).toEqual([]);
  });
});
