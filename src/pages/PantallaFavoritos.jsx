import { useFetch } from "../hooks/useFetch.js";
//Próximos: https://api.pandascore.co/csgo/matches/upcoming
//Running: https://api.pandascore.co/csgo/matches/running
//Past: https://api.pandascore.co/csgo/matches/past

function PantallaFavoritos() {
  const { data, loading, error } = useFetch(
    "https://api.pandascore.co/csgo/matches/running",
  );

  if (loading) return <p>Cargando partidos...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h2>Pantalla de Favoritos</h2>
      {data?.map((info) => (
        <li key={info.id}>{info.name}</li>
      ))}
    </div>
  );
}

export default PantallaFavoritos;
