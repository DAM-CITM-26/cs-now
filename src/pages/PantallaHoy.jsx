import Chip from "../components/Chip.jsx";
import LogoEquipo from "../components/LogoEquipo.jsx";
import TarjetaPartido from "../components/TarjetaPartido.jsx";
import { GetTournament } from "../utils/GetTournament.js";

import PARTIDOS from "../data/partidos.json";
import EQUIPOS from "../data/equipos.json";
import TORNEOS from "../data/torneos.json";

import styles from "../pages/PantallaHoy.module.css";

function PantallaHoy() {
  const separated = {};
  for (const match of PARTIDOS) {
    if (!separated[match.torneo]) {
      separated[match.torneo] = [match];
    } else {
      separated[match.torneo].push(match);
    }
  }
  //console.log(separated);

  return (
    <section className={styles.partidosList} style={{ marginTop: "10px" }}>
      {Object.entries(separated).map(([torneo, partidosDelTorneo]) => (
        <div key={torneo} style={{ padding: "0 0 3vh 0" }}>
          <div className={styles.row} style={{ justifyContent: "center" }}>
            <LogoEquipo equipo={GetTournament(torneo, TORNEOS)} />
            <Chip info={torneo} />
          </div>

          {partidosDelTorneo.map((partido) => (
            <TarjetaPartido
              key={partido.id}
              partido={partido}
              equipos={EQUIPOS}
            />
          ))}
        </div>
      ))}
    </section>
  );
}

export default PantallaHoy;
