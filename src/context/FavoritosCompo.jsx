import { useState } from "react";
import { favoritosContext } from "./FavoritosContext";

function FavoritosCompo({ children }) {
  const [favoritos, setFavoritos] = useState([]);

  return (
    <favoritosContext.Provider value={{ favoritos, setFavoritos }}>
      {children}
    </favoritosContext.Provider>
  );
}

export default FavoritosCompo;
