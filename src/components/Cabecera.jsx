import styles from "./Cabecera.module.css";
import logoImg from "../iconos/Logo.png";
import usuarioImg from "../iconos/Usuario.png";

function Cabecera({}) {
  return (
    <header className={styles.Header}>
      <img src={logoImg} alt="cs:now" className={styles.logo} />
      <div className={styles.row} style={{ gap: "4vw" }}>
        <input type="text" className={styles.finder} placeholder="Buscar" />
        <img
          src={usuarioImg}
          alt="Usuario"
          className={styles.user}
        />
      </div>
    </header>
  );
}

export default Cabecera;