import styles from "./Pestanas.module.css";

import homeNormal from "../iconos/Navegacion/Home1.png";
import homeActivo from "../iconos/Navegacion/Home.png";
import trofeoNormal from "../iconos/Navegacion/Trofeo1.png";
import trofeoActivo from "../iconos/Navegacion/Trofeo.png";
import estrellaNormal from "../iconos/Navegacion/Ranking1.png";
import estrellaActivo from "../iconos/Navegacion/Ranking.png";

const PESTANAS = [
  { id: "hoy", normal: homeNormal, activo: homeActivo, texto: "Hoy" },
  { id: "ranking", normal: trofeoNormal, activo: trofeoActivo, texto: "Ranking" },
  { id: "favoritos", normal: estrellaNormal, activo: estrellaActivo, texto: "Favoritos" },
];

// pestaña activa y avisa con onCambio(id) al pulsar una
function Pestanas({ actual, onCambio }) {
  return (
    <>
      <div className={styles.espacio} />
      <nav className={styles.pestanas} aria-label="Secciones">
        {PESTANAS.map((pestana) => {
          const esActual = pestana.id === actual;
          return (
            <button
              key={pestana.id}
              type="button"
              className={`${styles.pestana} ${esActual ? styles.activa : ""}`}
              aria-current={esActual ? "page" : undefined}
              onClick={() => onCambio(pestana.id)}
            >
              <img
                className={styles.icono}
                src={esActual ? pestana.activo : pestana.normal}
                alt=""
              />
              {pestana.texto}
            </button>
          );
        })}
      </nav>
    </>
  );
}

export default Pestanas;