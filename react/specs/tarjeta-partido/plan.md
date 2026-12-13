# Plan: Tarjeta de partido

**Módulo:** react
**Spec:** `spec.md`

## Archivo de código
- `src/components/TarjetaPartido.tsx` (más el cableado mínimo en `src/App.tsx`, que pide el README).

## Enfoque
- Función pura `calcularResultado(partido)` → `local | visitante | empate | pendiente`.
- Función pura `nombreDeEquipo(id, equipos)` con fallback al id.
- `TarjetaPartido` (props: `partido`, `equipos`) muestra fecha, nombres, marcador y estado.
- `App.tsx` hace el map de `TarjetaPartido` en una lista `aria-label="Partidos"`.

## Estándares que aplican
- Componente ≤ 40 líneas, ≤ 3 props, `key` por `id`, `import type`.
- Ganador con texto, no solo estilo. Nunca mostrar `null`.
- Tests con `getByRole`/`getByText`, ID del CA en el nombre.

## Riesgos y casos borde
- Goles `null` → "Por jugar". Id de equipo inexistente → se muestra el id.
