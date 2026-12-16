//Se encarga de devolver el equipo que está ganando
//Lo usamos para aplicar un estilo u otro según si está ganando o perdiendo
export function GetMatchStatus(partido) {
  if (partido.results[0].score > partido.results[1].score)
    return partido.opponents[0].opponent.name;
  if (partido.results[1].score > partido.results[0].score)
    return partido.opponents[1].opponent.name;
  return null;
}
