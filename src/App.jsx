import { Routes, Route } from "react-router";
import Cabecera from "./components/Cabecera.jsx";
import Pestanas from "./components/Pestanas.jsx";
import PantallaHoy from "./pages/PantallaHoy.jsx";
import PantallaPartido from "./pages/PantallaPartido.jsx";
import PantallaRanking from "./pages/PantallaRanking.jsx";
import PantallaFavoritos from "./pages/PantallaFavoritos.jsx";
import PantallaNoEncontrada from "./pages/PantallaNoEncontrada.jsx";

import styles from "./App.module.css";
import FavoritosCompo from "./context/FavoritosCompo.jsx";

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
  return (
    <>
      <FavoritosCompo>
        <main className={styles.main}>
          <Cabecera />
          <Routes>
            <Route path="/" element={<PantallaHoy />} />
            <Route path="/partido/:id" element={<PantallaPartido />} />
            <Route path="/ranking" element={<PantallaRanking />} />
            <Route path="/favoritos" element={<PantallaFavoritos />} />
            <Route path="*" element={<PantallaNoEncontrada />} />
          </Routes>
        </main>
        <Pestanas />
      </FavoritosCompo>
    </>
  );
}

export default App;
