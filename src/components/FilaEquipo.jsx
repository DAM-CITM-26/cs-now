import styles from "./FilaEquipo.module.css";

function FilaEquipo({ equipo, ganando }) {
  return (
    <div className={styles["equipo-info"]}>
      <span
        className={ganando ? styles.Gana : styles.Pierde}
        style={{ whiteSpace: "nowrap" }}
      >
        {equipo.name}
      </span>
    </div>
  );
}

export default FilaEquipo;
