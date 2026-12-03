import Chip from "../components/Chip.jsx";
import TarjetaPartido from "../components/TarjetaPartido.jsx";
import styles from "../pages/PantallaHoy.module.css";
import { useFetchToken } from "../hooks/useFetchToken.js";
import BotonNotificar from "../components/BotonNotificar.jsx";
import BotonRetry from "../components/BotonRetry.jsx";

//Próximos: https://api.pandascore.co/csgo/matches/upcoming
//Running: https://api.pandascore.co/csgo/matches/running
//Past: https://api.pandascore.co/csgo/matches/past
//Todos: https://api.pandascore.co/csgo/matches
function PantallaHoy() {
  //Fechas de prueba
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() - 1);
  const DateTomorrow = tomorrow.toISOString().split("T")[0];
  const hoy = new Date().toISOString().split("T")[0];

  //Configurado con CloudFlare para evitar problemas con CORS
  const WORKER_URL = "https://pandascore-proxy.andreu-narvaez.workers.dev";
  //Consulta con nuestro use effect
  const { data, loading, error, refetch } = useFetchToken(
    `${WORKER_URL}/csgo/matches?range[begin_at]=${DateTomorrow}T00:00:00Z,${hoy}T23:59:59Z&sort=begin_at`,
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
        <p className={styles.loading}>Cargando partidos de hoy...</p>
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
  }

  //console.log(separated);

  Object.entries(separated).map(
    (
      [league, matches], //Muestra todos los partidos por consola
    ) =>
      matches.forEach((match) => {
        console.log(match);
      }),
  );
  return (
    <section className={styles.partidosList} style={{ marginTop: "10px" }}>
      {loading && <p>Cargando partidos...</p>}
      {error ? <p>Error: {error}</p> : ""}

      {data &&
        Object.entries(separated).map(([league, matches]) => (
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
                <TarjetaPartido key={match.id} match={match} /> //Un partido por tarjeta (2 equipos)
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
