import styles from "./BotonRetry.module.css";
import { useState } from "react";
import retry from "../iconos/Botones/Retry.png";

function BotonRetry({ src, onToggle }) {
  const [activo, SetEstado] = useState(false);
  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation(); //según gemini, evita que el click se vaya hasta el padre
    const nuevoEstado = !activo;
    SetEstado(nuevoEstado);

    console.log("TryFetch");
    console.log("¿Existe onRetry?:", typeof onToggle);
    onToggle();
  };
  return (
    <>
      <button className={styles.retry} type="button" onClick={handleClick}>
        <img src={retry} alt="Reintentar" className={styles.retry} />{" "}
      </button>
    </>
  );
}

export default BotonRetry;
