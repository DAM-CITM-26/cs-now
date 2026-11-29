import Chip from "../components/Chip.jsx";
import LogoEquipo from "../components/LogoEquipo.jsx";
import TarjetaPartido from "../components/TarjetaPartido.jsx";
import { GetTournament } from "../utils/GetTournament.js";
import PARTIDOS from "../data/partidos.json";
import EQUIPOS from "../data/equipos.json";
import TORNEOS from "../data/torneos.json";
import styles from "../pages/PantallaHoy.module.css";

import { useFetch } from "../hooks/useFetch.js";
//Próximos: https://api.pandascore.co/csgo/matches/upcoming
//Running: https://api.pandascore.co/csgo/matches/running
//Past: https://api.pandascore.co/csgo/matches/past
//Todos: https://api.pandascore.co/csgo/matches
function PantallaHoy() {
  const hoy = new Date().toISOString().split("T")[0];
  const { data, loading, error } = useFetch(
    `https://api.pandascore.co/csgo/matches?range[begin_at]=${hoy}T00:00:00Z,${hoy}T23:59:59Z&sort=begin_at`,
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

  return (
    <section className={styles.partidosList} style={{ marginTop: "10px" }}>
      {Object.entries(separated).map(([league, matches]) => (
        <div key={league} style={{ padding: "0 0 3vh 0" }}>
          <div className={styles.row} style={{ justifyContent: "center" }}>
            <img
              src={matches[0].league.image_url}
              alt={matches[0].league.name}
              style={{ width: "20px" }}
            />
            <Chip info={league} />
          </div>
        </div>
      ))}
    </section>
  );
}

export default PantallaHoy;
/*          {matches.map((match) => (
            <TarjetaPartido key={match.id} partido={match} />
          ))}*/
