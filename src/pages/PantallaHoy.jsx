import Chip from "../components/Chip.jsx";
import TarjetaPartido from "../components/TarjetaPartido.jsx";
import styles from "../pages/PantallaHoy.module.css";
import { useFetchToken } from "../hooks/useFetchToken.js";

//Próximos: https://api.pandascore.co/csgo/matches/upcoming
//Running: https://api.pandascore.co/csgo/matches/running
//Past: https://api.pandascore.co/csgo/matches/past
//Todos: https://api.pandascore.co/csgo/matches
function PantallaHoy({ onAbrir }) {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() - 1);
  const DateTomorrow = tomorrow.toISOString().split("T")[0];

  const hoy = new Date().toISOString().split("T")[0];

  const { data, loading, error } = useFetchToken(
    `https://api.pandascore.co/csgo/matches?range[begin_at]=${DateTomorrow}T00:00:00Z,${hoy}T23:59:59Z&sort=begin_at`,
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

  //console.log(separated);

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
  return (
    <section className={styles.partidosList} style={{ marginTop: "10px" }}>
      {Object.entries(separated).map(([league, matches]) => (
        <div key={league} style={{ padding: "0 0 3vh 0" }}>
          <div className={styles.column} style={{ justifyContent: "center" }}>
            <Chip info={league} />
            <img
              src={matches[0].league.image_url}
              alt={matches[0].league.name}
              className={styles.logo}
            />
          </div>
          {matches.map((match) =>
            match.opponents?.length === 2 ? (
              <TarjetaPartido key={match.id} match={match} onAbrir={onAbrir} />
            ) : (
              ""
            ),
          )}
        </div>
      ))}
    </section>
  );
}

export default PantallaHoy;
/*          */
