import { NavLink } from "react-router";
import styles from "./Pestanas.module.css";

import homeNormal from "../iconos/Navegacion/Home1.png";
import homeActivo from "../iconos/Navegacion/Home.png";
import trofeoNormal from "../iconos/Navegacion/Trofeo1.png";
import trofeoActivo from "../iconos/Navegacion/Trofeo.png";
import estrellaNormal from "../iconos/Navegacion/Ranking1.png";
import estrellaActivo from "../iconos/Navegacion/Ranking.png";

const PESTANAS = [
  { ruta: "/", normal: homeNormal, activo: homeActivo, texto: "Hoy" },
  { ruta: "/ranking", normal: trofeoNormal, activo: trofeoActivo, texto: "Ranking" },
  { ruta: "/favoritos", normal: estrellaNormal, activo: estrellaActivo, texto: "Favoritos" },
];

// Barra de abajo: cada pestaña lleva a su dirección
function Pestanas() {
  return (
    <>
      <div className={styles.espacio} />
      <nav className={styles.pestanas} aria-label="Secciones">
        {PESTANAS.map((pestana) => (
          <NavLink
            key={pestana.ruta}
            to={pestana.ruta}
            end
            className={({ isActive }) =>
              `${styles.pestana} ${isActive ? styles.activa : ""}`
            }
          >
            {({ isActive }) => (
              <>
                <img
                  className={styles.icono}
                  src={isActive ? pestana.activo : pestana.normal}
                  alt=""
                />
                {pestana.texto}
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </>
  );
}

export default Pestanas;