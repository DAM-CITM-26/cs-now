import { describe, it, expect } from "vitest";
import { pestanaActiva } from "./pestanaActiva.js";

describe("pestanaActiva", () => {
  it("devuelve la pestana de cada seccion", () => {
    expect(pestanaActiva("/")).toBe("hoy");
    expect(pestanaActiva("/ranking")).toBe("ranking");
    expect(pestanaActiva("/favoritos")).toBe("favoritos");
  });

  it("la ficha de un partido cuenta como Hoy", () => {
    expect(pestanaActiva("/partido/7")).toBe("hoy");
  });

  it("devuelve null en una direccion que no existe", () => {
    expect(pestanaActiva("/loquesea")).toBeNull();
  });

  it("ignora la barra final", () => {
    expect(pestanaActiva("/ranking/")).toBe("ranking");
  });

  it("una ficha sin id o con partes de mas no cuenta", () => {
    expect(pestanaActiva("/partido/")).toBeNull();
    expect(pestanaActiva("/partido/7/extra")).toBeNull();
  });
});