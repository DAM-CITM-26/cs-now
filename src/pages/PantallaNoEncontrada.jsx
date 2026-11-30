import { Link } from "react-router";
import styles from "./PantallaNoEncontrada.module.css";

// Pantalla para una dirección o un elemento que no existe.
function PantallaNoEncontrada() {
  return (
    <section className={styles.contenedor}>
      <p className={styles.icono} aria-hidden="true">🧭</p>
      <h2 className={styles.titulo}>Página no encontrada</h2>
      <p className={styles.texto}>La dirección que buscas no existe.</p>
      <Link
        to="/"
        className={styles.boton}
        style={{ display: "inline-block", textDecoration: "none" }}
      >
        Volver al inicio
      </Link>
    </section>
  );
}

export default PantallaNoEncontrada;