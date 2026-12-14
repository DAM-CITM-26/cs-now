// Devuelve la pestana que corresponde a una ruta, o null si la ruta no existe
export function pestanaActiva(ruta) {
  // Quita la barra final, salvo en la raiz
  const limpia = ruta.length > 1 ? ruta.replace(/\/+$/, "") : ruta;

  if (limpia === "/") return "hoy";
  // La ficha de un partido cuenta como Hoy
  if (/^\/partido\/[^/]+$/.test(limpia)) return "hoy";
  if (limpia === "/ranking") return "ranking";
  if (limpia === "/favoritos") return "favoritos";
  return null;
}