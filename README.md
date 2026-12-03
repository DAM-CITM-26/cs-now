# CS-NOW

App web para seguir los partidos y el ranking de Counter-Strike 2: partidos del día, ficha de cada partido, ranking de equipos y favoritos.

## Cómo arrancarla

```bash
npm install
npm run dev
```

Otros scripts: `npm run build` (compilar), `npm run preview` (probar la build) y `npm run lint` (oxlint).

### Variables de entorno

La ficha de partido lee el token de PandaScore de `import.meta.env.VITE_PANDASCORE_TOKEN`. Crea un fichero `.env` en la raíz del proyecto (no se sube a git):

```
VITE_PANDASCORE_TOKEN=tu_token
```

## Enlaces

- Trello: https://trello.com/b/IPMC2dpf/cs-now
- Referencia: https://dam-citm-26.github.io/referencias/cs-now/

## Tecnologías

- React 19 + Vite
- react-router (con `HashRouter`, así que las direcciones llevan `#/`)
- CSS Modules (un `.module.css` por componente o pantalla)
- APIs: [PandaScore](https://api.pandascore.co) (partidos) y [CitoAPI](https://api.citoapi.com) (ranking VRS)

## Rutas

| Ruta           | Pantalla               | Qué muestra                                  |
| -------------- | ---------------------- | -------------------------------------------- |
| `/`            | `PantallaHoy`          | Partidos de ayer y hoy, agrupados por liga   |
| `/partido/:id` | `PantallaPartido`      | Ficha de un partido                          |
| `/ranking`     | `PantallaRanking`      | Ranking VRS de equipos                       |
| `/favoritos`   | `PantallaFavoritos`    | Partidos del día (favoritos, en desarrollo)  |
| `*`            | `PantallaNoEncontrada` | Pantalla 404 con botón para volver al inicio |

## Carpetas

- `src/components`: componentes reutilizables
- `src/pages`: una pantalla por fichero
- `src/hooks`: hooks propios para pedir datos a las APIs
- `src/data`: apis
- `src/utils`: funciones puras
- `src/docs`: ejemplos de respuestas de las APIs (modelo de datos)
- `src/iconos`: iconos de la interfaz (navegación, botones, países, mapas, HUD, redes...)
- `src/assets`: logos de equipos (`Teams`) y de torneos (`Tournaments`)

### Pantallas (`src/pages`)

- `PantallaHoy.jsx` + `PantallaHoy.module.css`: lista de partidos agrupados por liga
- `PantallaPartido.jsx` + `PantallaPartido.module.css`: ficha de un partido. Usa el partido recibido desde la tarjeta (`location.state`) o, si se abre la dirección a mano, lo pide a la API
- `PantallaRanking.jsx`: ranking de equipos con `TarjetaRanking`
- `PantallaFavoritos.jsx`: pantalla de favoritos
- `PantallaNoEncontrada.jsx` + `PantallaNoEncontrada.module.css`: 404, también se usa cuando un partido no existe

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
- Estilos compartidos: `App.module.css`, `Aviso.module.css`, `Panel.module.css`

### Hooks (`src/hooks`)

- `useFetch(url)`: `fetch` con cabecera `x-api-key` (CitoAPI). Devuelve `{ data, loading, error }`
- `useFetchToken(url, token)`: `fetch` con cabecera `Authorization: Bearer` (PandaScore). Devuelve `{ data, loading, error }`

### Utilidades (`src/utils`)

- `GetMatchStatus`: devuelve el nombre del equipo ganador de un partido (o `null` si hay empate)
- `GetTeam`: busca un equipo por nombre en una lista
- `GetTournament`: busca un torneo por nombre en una lista

### Datos y documentación

- `docs`: `MatchEjemplo.json`, `EquipoEjemplo.json` y `PandaScoreEjemplo.json` (respuestas de ejemplo de las APIs)s
