import { useState } from "react";
import Cabecera from "./components/Cabecera.jsx";
import Pestanas from "./components/Pestanas.jsx";
import PantallaHoy from "./pages/PantallaHoy.jsx";
import PantallaPartido from "./pages/PantallaPartido.jsx";
import PantallaRanking from "./pages/PantallaRanking.jsx";
import PantallaFavoritos from "./pages/PantallaFavoritos.jsx";

import styles from "./App.module.css";

function cargar(clave, inicial) {
  const guardado = localStorage.getItem("cs-now-" + clave);
  return guardado ? JSON.parse(guardado) : inicial;
}

function guardar(clave, valor) {
  localStorage.setItem("cs-now-" + clave, JSON.stringify(valor));
}

const estado = {
  torneo: "Todos", // P1 · chips de torneo
  favoritos: cargar("favoritos", []), // P4 · ids de los equipos que sigo (se recuerdan)
  capa: null,
  aviso: null,
};

function App() {
  // Qué pantalla se está viendo: "hoy", "ranking" o "favoritos"
  const [pantalla, setPantalla] = useState("hoy");
  // El partido que está abierto (null = ninguno)
  const [partidoAbierto, setPartidoAbierto] = useState(null);

  // Al pulsar una pestaña, se cierra la ficha del partido
  function cambiarPantalla(id) {
    setPantalla(id);
    setPartidoAbierto(null);
  }

  return (
    <>
      <main className={styles.main}>
        <Cabecera />
        {partidoAbierto !== null ? (
          <PantallaPartido
            match={partidoAbierto}
            onVolver={() => setPartidoAbierto(null)}
          />
        ) : (
          <>
            {pantalla === "hoy" ? <PantallaHoy onAbrir={setPartidoAbierto} /> : ""}
            {pantalla === "ranking" ? <PantallaRanking /> : ""}
            {pantalla === "favoritos" ? <PantallaFavoritos /> : ""}
          </>
        )}
      </main>
      <Pestanas actual={pantalla} onCambio={cambiarPantalla} />
    </>
  );
}

export default App;