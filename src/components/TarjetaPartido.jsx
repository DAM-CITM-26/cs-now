import { useNavigate } from "react-router";
import FilaEquipo from "./FilaEquipo";
import { GetMatchStatus } from "../utils/GetMatchStatus.js";
import styles from "./TarjetaPartido.module.css";
import stylesFila from "./FilaEquipo.module.css";
import Marcador from "./Marcador.jsx";
import MarcadorGlobal from "./MarcadorGlobal.jsx";
import BotonNotificar from "./BotonNotificar.jsx";
import LiveChip from "./LiveChip.jsx";
import Chip from "./Chip.jsx";
import LogoEquipo from "./LogoEquipo.jsx";
import { useLocation } from "react-router";

function TarjetaPartido({ match }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const equipoA = match.opponents[0].opponent;
  const equipoB = match.opponents[1].opponent;

  const ganador = GetMatchStatus(match);

  let statusA = stylesFila.Draw;
  let statusB = stylesFila.Draw;

  if (ganador == equipoA.name) {
    statusA = stylesFila.Winning;
    statusB = stylesFila.Losing;
  } else if (ganador == equipoB.name) {
    statusB = stylesFila.Winning;
    statusA = stylesFila.Losing;
  }

  const botonPulsado = (id, nuevoEstado) => {
    console.log(`Alarma match ${id}: ${nuevoEstado}`);
  };

  const hora = new Date(match.begin_at).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div>
      {/* Al pulsar la tarjeta se va a la dirección de ese partido */}
      <a
        className={styles.card}
        style={{ cursor: "pointer" }}
        onClick={() =>
          navigate(`/partido/${match.id}`, {
            state: { match, desde: pathname },
          })
        }
      >
        <div className={styles.row} style={{ justifyContent: "space-between" }}>
          <div className={styles.row} style={{ gap: "10%" }}>
            {match.status === "running" || match.status === "finished" ? (
              match.status === "finished" ? (
                <div className={styles.column}>
                  <span>End</span>
                  <span>BO{match.number_of_games} </span>
                </div>
              ) : (
                <div className={styles.column}>
                  <LiveChip />
                  <span>BO{match.number_of_games} </span>
                </div>
              )
            ) : (
              <div className={styles.column}>
                <span>{hora} </span>
                <span>BO{match.number_of_games} </span>
              </div>
            )}

            <div className={styles.row} style={{ gap: "8%" }}>
              <div className={styles.column} style={{ gap: "10%" }}>
                <LogoEquipo equipo={equipoA} />
                <LogoEquipo equipo={equipoB} />
              </div>
              <div
                className={styles.column}
                style={{ alignItems: "flex-start", gap: "10%" }}
              >
                <FilaEquipo
                  equipo={equipoA}
                  ganando={GetMatchStatus(match) === equipoA.name}
                />
                <FilaEquipo
                  equipo={equipoB}
                  ganando={GetMatchStatus(match) === equipoB.name}
                />
              </div>
            </div>
          </div>

          {match.status === "running" || match.status === "finished" ? (
            match.status === "finished" ? (
              <div className={styles.row} style={{ gap: "10px" }}>
                <div className={styles.column}>
                  <Marcador rondas={match.results[0].score} status={statusA} />
                  <Marcador rondas={match.results[1].score} status={statusB} />
                </div>
              </div>
            ) : (
              <div className={styles.row} style={{ gap: "10px" }}>
                <div className={styles.column}>
                  <Marcador rondas={match.results[0].score} status={statusA} />
                  <Marcador rondas={match.results[1].score} status={statusB} />
                </div>

                <div className={styles.column}>
                  <MarcadorGlobal
                    global={match.results[0].score}
                    matchState={match.estado}
                  />
                  <MarcadorGlobal
                    global={match.results[1].score}
                    matchState={match.estado}
                  />
                </div>
              </div>
            )
          ) : (
            /* Pulsar la campana no abre la ficha (demomentoo¿)*/
            <span
              style={{ display: "contents" }}
              onClick={(e) => e.stopPropagation()}
            >
              <BotonNotificar matchId={match.id} onToggle={botonPulsado} />
            </span>
          )}
        </div>
      </a>
    </div>
  );
}

export default TarjetaPartido;
