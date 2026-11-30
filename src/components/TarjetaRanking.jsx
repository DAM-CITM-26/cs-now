import styles from "./TarjetaRanking.module.css";
import Chip from "../components/Chip.jsx";

function TarjetaRanking({ team }) {
  return (
    <div>
      <article className={styles.card} style={{ cursor: "pointer" }}>
        <div className={styles.row} style={{ justifyContent: "space-between" }}>
          <div className={styles.row} style={{ gap: "10%" }}>
            <p className={styles.NumRank}>#{team.rank}</p>
            <div className={styles.row} style={{ gap: "10%" }}>
              <div className={styles.row} style={{ gap: "8%" }}>
                <img
                  src={
                    team.team.darkUiLogoUrl != null
                      ? team.team.darkUiLogoUrl
                      : team.team.logoUrl
                  }
                  style={{ width: "50px", height: "50px" }}
                  alt=""
                />
                <p className={styles.TeamName}>{team.teamName}</p>
              </div>
            </div>
          </div>
          <Chip info={`${team.points} pts`} />
        </div>
      </article>
    </div>
  );
}

export default TarjetaRanking;
