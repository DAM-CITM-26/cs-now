import { useFetchToken } from "../hooks/useFetchToken.js";
//Próximos: https://api.pandascore.co/csgo/matches/upcoming
//Running: https://api.pandascore.co/csgo/matches/running
//Past: https://api.pandascore.co/csgo/matches/past
//Todos: https://api.pandascore.co/csgo/matches

function PantallaFavoritos() {
  const hoy = new Date().toISOString().split("T")[0];
  const { data, loading, error } = useFetchToken(
    `https://api.pandascore.co/csgo/matches?range[begin_at]=${hoy}T00:00:00Z,${hoy}T23:59:59Z&sort=begin_at`,
    "K7ji2rSbsc3ua4H9lkO2HLCM0J2NMsTsGze_zlIVDjtRKEXkbjg",
  );

  if (loading) return <p>Cargando partidos...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!data) return null;

  const separated = {};
  for (const match of data) {
    if (!separated[match.league.name]) {
      separated[match.league.name] = [match];
    } else {
      separated[match.league.name].push(match);
    }
  }

  Object.entries(separated).map(([league, matches]) =>
    matches.forEach((match) => {
      /*console.log(
        match.opponents[0].opponent.name,
        "vs",
        match.opponents[1].opponent.name,
      );*/
      console.log(match);
    }),
  );
  //console.log(separated);

  return (
    <div>
      <h2>Pantalla de Favoritos</h2>

      {Object.entries(separated).map(([league, matches]) => (
        <>
          <div>
            <img
              src={matches[0].league.image_url}
              style={{ width: "20px" }}
              alt={matches[0].league.name}
            />
            <h2>{league}</h2>
          </div>

          {matches.map((match) =>
            match.opponents?.length === 2 ? (
              <img
                src={match.opponents[0].opponent.image_url}
                style={{ width: "20px" }}
                alt=""
              />
            ) : (
              ""
            ),
          )}
        </>
      ))}
    </div>
  );
}

export default PantallaFavoritos;
