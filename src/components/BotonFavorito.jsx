import { useState } from "react";
import styles from "./BotonFavorito.module.css";

import { useContext } from "react";
import { favoritosContext } from "../context/FavoritosContext.js";

function BotonFavorito({ equipo }) {
  const { favoritos, setFavoritos } = useContext(favoritosContext);

  const activo = favoritos.some((item) => item.name === equipo.name);

  //const activo = favoritos.some((item) => item.name === equipo.name);
  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation(); //según gemini, evita que el click se vaya hasta el padre
    const nuevoEstado = !activo;

    if (!nuevoEstado) {
      setFavoritos((prev) => prev.filter((item) => item.name !== equipo.name));
    } else {
      setFavoritos((prev) => [...prev, equipo]);
    }
    /*console.log("Añadido: " + equipo.name);
    console.log(favoritos);*/
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`${styles.idle} ${activo ? styles.active : ""}`}
    ></button>
  );
}

export default BotonFavorito;
