### Hooks (`src/hooks`)

- `useFetch(url)`: `fetch` con cabecera `x-api-key` (CitoAPI). Devuelve `{ data, loading, error }`
- `useFetchToken(url, token)`: `fetch` con cabecera `Authorization: Bearer` (PandaScore). Devuelve `{ data, loading, error }`
