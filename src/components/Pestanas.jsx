import styles from "./Pestanas.module.css";

const PESTANAS = [
  { id: "hoy", icono: "🎯", texto: "Hoy" },
  { id: "ranking", icono: "🏆", texto: "Ranking" },
  { id: "favoritos", icono: "⭐", texto: "Favoritos" },
];

// Barra de abajo. Recibe la pestaña activa y avisa con onCambio(id) al pulsar una
function Pestanas({ actual, onCambio }) {
  
  return (
    <>
      <div className={styles.espacio} />
      <nav className={styles.pestanas} aria-label="Secciones">
        {PESTANAS.map((pestana) => (
          <button
            key={pestana.id}
            type="button"
            className={`${styles.pestana} ${pestana.id === actual ? styles.activa : ""}`}
            aria-current={pestana.id === actual ? "page" : undefined}
            onClick={() => onCambio(pestana.id)}
          >
            <span className={styles.icono} aria-hidden="true">
              {pestana.icono}
            </span>
            {pestana.texto}
          </button>
        ))}
      </nav>
    </>
  );
}

export default Pestanas;