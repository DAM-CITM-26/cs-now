import { Navigate, useLocation, useNavigate, useParams } from "react-router";
import Chip from "../components/Chip.jsx";
import LiveChip from "../components/LiveChip.jsx";
import LogoEquipo from "../components/LogoEquipo.jsx";
import BotonFavorito from "../components/BotonFavorito.jsx";
import Marcador from "../components/Marcador.jsx";
import stylesFila from "../components/FilaEquipo.module.css";
import { GetMatchStatus } from "../utils/GetMatchStatus.js";
import { useFetch } from "../hooks/useFetch.js";
import PantallaNoEncontrada from "./PantallaNoEncontrada.jsx";
import styles from "./PantallaPartido.module.css";

function formatearFecha(fecha) {
  if (!fecha) return "Sin fecha";
  return new Date(fecha).toLocaleString("es-ES", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

// Ficha de un partido muestra los datos de la tarjeta, poco maquetado.
// Si se llega desde una tarjeta, el partido viene en location.state;
// si se abre la dirección a mano, se pide a la API.
function PantallaPartido() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state } = useLocation();
  const { data, error } = useFetch(
    `https://api.pandascore.co/matches/${id}`,
    import.meta.env.VITE_PANDASCORE_TOKEN,
  );

  const match = state?.match ?? data;

  if (!match && !error) return <p>Cargando partido...</p>;
 // Si el partido no existe, se redirige a una direccion que no existe
// Asi la barra de pestanas no marca ninguna
if (!match || match.opponents?.length !== 2) {
  return <Navigate to="/no-encontrado" replace />;
}

  const equipoA = match.opponents[0].opponent;
  const equipoB = match.opponents[1].opponent;

  const enDirecto = match.status === "running";
  const empezado = enDirecto || match.status === "finished";
  const ganador = GetMatchStatus(match);

  // Mismos colores de marcador que en la tarjeta
  let statusA = stylesFila.DrawBig;
  let statusB = stylesFila.DrawBig;
  if (ganador == equipoA.name) {
    statusA = stylesFila.WinningBig;
    statusB = stylesFila.LosingBig;
  } else if (ganador == equipoB.name) {
    statusB = stylesFila.WinningBig;
    statusA = stylesFila.LosingBig;
  }

  const fila = (equipo, puntos, status) => (
    <div className={styles.column}>
      <div className={styles.equipo}>
        <img
          src={
            equipo.dark_mode_image_url != null
              ? equipo.dark_mode_image_url
              : equipo.image_url
          }
          alt={equipo.name}
          style={{ width: "75px", height: "75px", objectFit: "contain" }}
        />
        <span>{equipo.name}</span>
        <BotonFavorito equipo={equipo} />
      </div>
      {empezado && <Marcador rondas={puntos} status={status} />}
    </div>
  );

  return (
    <section className={styles.pagina}>
      <button
        type="button"
        className={styles.volver}
        onClick={() => navigate("/")}
      >
        ← Volver
      </button>

      <div className={styles.centro}>
        <Chip info={match.league?.name} />
      </div>

      <div className={styles.card}>
        <div className={styles.estado}>
          {enDirecto ? (
            <LiveChip />
          ) : (
            <span>{match.status === "finished" ? "End" : "Próximo"}</span>
          )}
          <span>BO{match.number_of_games}</span>
        </div>
        <div className={styles.row}>
          {fila(equipoA, match.results[0].score, statusA)}
          {fila(equipoB, match.results[1].score, statusB)}
        </div>
      </div>

      <div className={styles.card}>
        <p>Torneo: {match.tournament?.name}</p>
        <p>Ronda: {match.name}</p>
        <p>Fecha: {formatearFecha(match.begin_at ?? match.scheduled_at)}</p>
      </div>
    </section>
  );
}

export default PantallaPartido;
