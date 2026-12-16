import { Link, useLocation } from "react-router";
import { pestanaActiva } from "../utils/pestanaActiva.js";
import styles from "./Pestanas.module.css";

import homeNormal from "../iconos/Navegacion/Home1.png";
import homeActivo from "../iconos/Navegacion/Home.png";
import trofeoNormal from "../iconos/Navegacion/Trofeo1.png";
import trofeoActivo from "../iconos/Navegacion/Trofeo.png";
import estrellaNormal from "../iconos/Navegacion/Ranking1.png";
import estrellaActivo from "../iconos/Navegacion/Ranking.png";

const PESTANAS = [
  {
    id: "hoy",
    ruta: "/",
    normal: homeNormal,
    activo: homeActivo,
    texto: "Hoy",
  },
  {
    id: "ranking",
    ruta: "/ranking",
    normal: trofeoNormal,
    activo: trofeoActivo,
    texto: "Ranking",
  },
  {
    id: "favoritos",
    ruta: "/favoritos",
    normal: estrellaNormal,
    activo: estrellaActivo,
    texto: "Favoritos",
  },
];

// Barra de abajo: marca la pestana de la pantalla actual
// En una direccion que no existe no se marca ninguna
function Pestanas() {
  const { pathname, state } = useLocation();
  const actual = pestanaActiva(state?.desde || pathname);
  return (
    <>
      <div className={styles.espacio} />
      <nav className={styles.pestanas} aria-label="Secciones">
        {PESTANAS.map((pestana) => {
          const esActual = pestana.id === actual;
          return (
            <Link
              key={pestana.id}
              to={pestana.ruta}
              className={`${styles.pestana} ${esActual ? styles.activa : ""}`}
              aria-current={esActual ? "page" : undefined}
            >
              <img
                className={styles.icono}
                src={esActual ? pestana.activo : pestana.normal}
                alt=""
              />
              {pestana.texto}
            </Link>
          );
        })}
      </nav>
    </>
  );
}

export default Pestanas;
