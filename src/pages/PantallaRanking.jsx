import TarjetaRanking from "../components/TarjetaRanking.jsx";
import { useFetch } from "../hooks/useFetch.js";
import styles from "../pages/PantallaHoy.module.css";

//vrs: https://api.citoapi.com/api/v1/cs2/rankings/vrs
//InfoEquipo: https://api.citoapi.com/api/v1/cs2/teams/{teamIdOrSlug}

function PantallaRanking() {
  const { data, loading, error } = useFetch(
    "https://api.citoapi.com/api/v1/cs2/rankings/vrs?10",
  );

  if (loading) {
    return (
      <div
        className={styles.RankingList}
        style={{
          marginTop: "10px",
          height: "65vh",
          width: "auto",
          alignItems: "center",
        }}
      >
        {/*<img
          src="src\iconos\CSNOW_Logo_Acento.png"
          alt="CSNOW"
          style={{ height: "20vh", width: "fit-content" }}
        />*/}

        <p className={styles.loading}>Cargando ranking...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.RankingList} style={{ marginTop: "10px" }}>
        <p>Error: {error}</p>
      </div>
    );
  }

  const separated = {};
  if (data) {
    for (const team of data.data) {
      if (!separated[team.teamName]) {
        separated[team.teamName] = [team];
      } else {
        separated[team.teamName].push(team);
      }
    }
  }
  //console.log(data.data);

  console.log(separated);
  return (
    <div className={styles.RankingList} style={{ marginTop: "10px" }}>
      {loading && <p>Cargando partidos...</p>}
      {console.log(loading)}
      {error ? <p>Error: {error}</p> : ""}
      {Object.entries(separated).map(([teamname, teams]) =>
        teams.map((team) => <TarjetaRanking team={team} />),
      )}
    </div>
  );
}

export default PantallaRanking;
