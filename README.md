# CS-NOW

App web para seguir los partidos y el ranking de Counter-Strike 2: partidos del día, ficha de cada partido, ranking de equipos y favoritos.

## Cómo arrancarla

```bash
npm install
npm install react-router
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

## Carpetas

- `src/components`: componentes reutilizables
- `src/pages`: una pantalla por fichero
- `src/hooks`: hooks propios para pedir datos a las APIs
- `src/data`: apis
- `src/utils`: funciones puras
- `src/docs`: ejemplos de respuestas de las APIs (modelo de datos)
- `src/iconos`: iconos de la interfaz (navegación, botones, países, mapas, HUD, redes...)
- `src/assets`: logos de equipos (`Teams`) y de torneos (`Tournaments`)

### Pages (`src/pages`)

- `PantallaHoy.jsx` + `PantallaHoy.module.css`: lista de partidos agrupados por liga
- `PantallaPartido.jsx` + `PantallaPartido.module.css`: ficha de un partido. Usa el partido recibido desde la tarjeta (`location.state`) o, si se abre la dirección a mano, lo pide a la API
- `PantallaRanking.jsx`: ranking de equipos con `TarjetaRanking`
- `PantallaFavoritos.jsx`: pantalla de favoritos
- `PantallaNoEncontrada.jsx` + `PantallaNoEncontrada.module.css`: 404, también se usa cuando un partido no existe
