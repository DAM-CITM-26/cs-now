### Componentes (`src/components`)

- `Cabecera`: logo, buscador y usuario
- `Pestanas`: barra de navegación inferior (Hoy, Ranking, Favoritos) con `NavLink`
- `TarjetaPartido`: tarjeta de un partido; al pulsarla lleva a `/partido/:id`
- `ListaPartidos`: lista de tarjetas de partido
- `TarjetaRanking`: fila del ranking (posición, logo, nombre y puntos)
- `FilaEquipo`: nombre de un equipo, resaltado si va ganando
- `LogoEquipo`: logo de un equipo (usa la versión para modo oscuro si existe)
- `Marcador`: rondas de un equipo
- `MarcadorGlobal`: marcador global del partido (mapas ganados)
- `BotonNotificar`: botón de alarma/notificación de un partido
- `Chip`: etiqueta con información (por ejemplo, los puntos)
- `LiveChip`: etiqueta «Live» para partidos en directo
- `BotónFavoritos`: botón para marcar favoritos
- Estilos compartidos: `App.module.css`, `Aviso.module.css`, `Panel.module.css`
