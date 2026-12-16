import { useFetch } from "../hooks/useFetch.js";
import styles from "../pages/PantallaHoy.module.css";
import BotonRetry from "../components/BotonRetry.jsx";
import TarjetaPartido from "../components/TarjetaPartido.jsx";
import Chip from "../components/Chip.jsx";

import { useContext } from "react";
import { favoritosContext } from "../context/FavoritosContext.js";
//Próximos: https://api.pandascore.co/csgo/matches/upcoming
//Running: https://api.pandascore.co/csgo/matches/running
//Past: https://api.pandascore.co/csgo/matches/past
//Todos: https://api.pandascore.co/csgo/matches

function PantallaFavoritos() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const DateTomorrow = tomorrow.toISOString().split("T")[0];

  const hoy = new Date().toISOString().split("T")[0];
  const { favoritos, setFavoritos } = useContext(favoritosContext);

  //Configurado con CloudFlare para evitar problemas con CORS
  const WORKER_URL = "https://pandascore-proxy.andreu-narvaez.workers.dev";
  //Consulta con nuestro use effect
  const { data, loading, error, refetch } = useFetch(
    `${WORKER_URL}/csgo/matches?range[begin_at]=${hoy}T00:00:00Z,${DateTomorrow}T23:59:59Z&sort=begin_at`,
  );

  if (error) {
    return (
      <div
        className={styles.RankingList}
        style={{
          marginTop: "10px",
          height: "65vh",
          width: "auto",
          alignItems: "center",
          gap: "10%",
        }}
      >
        <div
          className={styles.column}
          style={{
            gap: "50%",
          }}
        >
          <p className={styles.loading}>Conexión perdida!</p>
          <BotonRetry onToggle={refetch} />
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div
        className={styles.RankingList}
        style={{
          marginTop: "10px",
          height: "65vh",
          width: "auto",
          alignItems: "center",
        }}
      >
        {/*<img
            src="src\iconos\CSNOW_Logo_Acento.png"
            alt="CSNOW"
            style={{ height: "20vh", width: "fit-content" }}
          />*/}

        <p className={styles.loading}>Cargando favoritos...</p>
      </div>
    );
  }

  //Separamos toda la información por torneos
  const separated = {};
  if (data) {
    for (const match of data) {
      if (!separated[match.league.name]) {
        separated[match.league.name] = [match];
      } else {
        separated[match.league.name].push(match);
      }
    }
    Object.entries(separated).map(([league, matches]) =>
      matches.forEach((match) => {}),
    );
  }

  //La variable partidosFavoritos, se encarga de recibir los partidos que se mostrarán
  // en favoritos según si uno de los equipos aparece en la lista
  const partidosFavoritos = Object.values(separated)
    .flat()
    .filter((match) => {
      if (match.status === "finished") return false;
      if (match.opponents?.length !== 2) return false;

      const equipoA = match.opponents[0].opponent.name;
      const equipoB = match.opponents[1].opponent.name;
      return favoritos.some(
        (fav) => fav.name === equipoA || fav.name === equipoB,
      );
    });

  return (
    <section className={styles.partidosList} style={{ marginTop: "10px" }}>
      <div className={styles.column} style={{ justifyContent: "center" }}>
        <Chip info={"Favoritos"} />
      </div>

      <div>
        {partidosFavoritos.map((match) => (
          <TarjetaPartido key={match.id} match={match} />
        ))}
      </div>
    </section>
  );
}

export default PantallaFavoritos;
