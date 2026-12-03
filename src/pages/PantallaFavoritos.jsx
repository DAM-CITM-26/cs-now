import { useFetchToken } from "../hooks/useFetchToken.js";
import styles from "../pages/PantallaHoy.module.css";
import BotonRetry from "../components/BotonRetry.jsx";
import retry from "../iconos/Botones/Retry.png";

//Próximos: https://api.pandascore.co/csgo/matches/upcoming
//Running: https://api.pandascore.co/csgo/matches/running
//Past: https://api.pandascore.co/csgo/matches/past
//Todos: https://api.pandascore.co/csgo/matches

function PantallaFavoritos() {
  //Consulta con nuestro use effect: useFetch
  //Fecha de consulta
  const hoy = new Date().toISOString().split("T")[0];

  //Configurado con CloudFlare para evitar problemas con CORS
  const WORKER_URL = "https://pandascore-proxy.andreu-narvaez.workers.dev";
  //Consulta con nuestro use effect
  const { data, loading, error, refetch } = useFetchToken(
    `https://api.pandascore.co/csgo/matches?range[begin_at]=${hoy}T00:00:00Z,${hoy}T23:59:59Z&sort=begin_at`,
  );

  //Si tiene un error muestra un mensaje de error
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

  //Si está cargando, muestra el texto de cambiando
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
        <p className={styles.loading}>Cargando ranking...</p>
      </div>
    );
  }

  //Separamos los partidos por torneo, cada torneo tendrá una lista de partidos
  const separated = {};
  if (data) {
    //Comprobamos si existen datos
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
  }

  return (
    <div>
      {data &&
        Object.entries(separated).map(([league, matches]) => (
          <>
            <h2>Pantalla de Favoritos</h2>
            <div className={styles.partidosList}>
              <img
                src={matches[0].league.image_url}
                style={{ width: "20px" }}
                alt={matches[0].league.name}
              />
              <h2>{league}</h2>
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
            </div>
          </>
        ))}
    </div>
  );
}

export default PantallaFavoritos;
