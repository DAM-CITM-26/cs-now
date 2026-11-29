import styles from "./PantallaNoEncontrada.module.css";

// Pantalla para una dirección o un elemento que no existe.

function PantallaNoEncontrada({ onVolver }) {
  return (
    <section className={styles.contenedor}>
      <p className={styles.icono} aria-hidden="true">🧭</p>
      <h2 className={styles.titulo}>Pagina no encontrada</h2>
      <p className={styles.texto}>La direccion que buscas no existe.</p>
      {onVolver && (
        <button type="button" className={styles.boton} onClick={onVolver}>
          Volver al inicio
        </button>
      )}
    </section>
  );
}

// onVolver pulsar para "Volver al inicio".

export default PantallaNoEncontrada;