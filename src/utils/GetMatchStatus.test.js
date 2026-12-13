import { describe, it, expect } from "vitest";
import { GetMatchStatus } from "./GetMatchStatus.js";

// Crea un partido minimo con dos equipos y su marcador
function crearPartido(scoreA, scoreB) {
  return {
    opponents: [
      { opponent: { name: "Navi" } },
      { opponent: { name: "Faze" } },
    ],
    results: [{ score: scoreA }, { score: scoreB }],
  };
}

describe("GetMatchStatus", () => {
  it("devuelve el primer equipo si tiene mas puntos", () => {
    expect(GetMatchStatus(crearPartido(2, 1))).toBe("Navi");
  });

  it("devuelve el segundo equipo si tiene mas puntos", () => {
    expect(GetMatchStatus(crearPartido(0, 1))).toBe("Faze");
  });

  it("devuelve null si van empatados", () => {
    expect(GetMatchStatus(crearPartido(1, 1))).toBeNull();
  });

  it("devuelve null si el partido no ha empezado (0 - 0)", () => {
    expect(GetMatchStatus(crearPartido(0, 0))).toBeNull();
  });
});