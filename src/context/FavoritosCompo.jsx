import { useEffect, useState } from "react";
import { favoritosContext } from "./FavoritosContext";

function FavoritosCompo({ children }) {
  const [favoritos, setFavoritos] = useState(() => {
    const guardados = localStorage.getItem("favoritos_cs");
    return guardados ? JSON.parse(guardados) : [];
  });

  useEffect(() => {
    localStorage.setItem("favoritos_cs", JSON.stringify(favoritos));
  }, [favoritos]);

  return (
    <favoritosContext.Provider value={{ favoritos, setFavoritos }}>
      {children}
    </favoritosContext.Provider>
  );
}

export default FavoritosCompo;
