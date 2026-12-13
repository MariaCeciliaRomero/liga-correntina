# Revisión: Tarjeta de partido

**Revisor:** agente `revisor` (contexto limpio), contra `spec.md` y los estándares general y react.
**Veredicto:** OK, sin bloqueantes.

## Cumplimiento
- HU-1: cubierta por `e2e/partidos.spec.ts`.
- CA-1, CA-2, CA-3: un test cada uno con su ID en `src/components/TarjetaPartido.test.tsx`.
- Decisiones de la spec implementadas. Componente de 25 líneas y 2 props; `import type`, `key` por `id`, lógica pura fuera del componente.
- T3 (prueba humana) se marcó con el OK de la persona, antes de escribir el E2E.
- Sin código hecho solo para pasar tests. `ListaEquipos` sin cambios.

## Hallazgos (menores)
1. **Casos borde sin test:** fallback al id cuando el equipo no existe, victoria del visitante, empate sin nadie en negrita.
2. **Textos mágicos:** "Ganó", "Fecha" y " vs " estaban escritos directo en `TarjetaPartido.tsx`.
3. **Un componente por archivo:** el subcomponente `Nombre` era un segundo componente en `TarjetaPartido.tsx`. Además, " vs " no figuraba en la spec.

Nota: la regla `ul[aria-label="Partidos"]` de `estilos.css` depende del `aria-label`.

## Seguimiento
- **2, arreglado:** constantes `TEXTO_GANO`, `TEXTO_FECHA` y `SEPARADOR_SIN_JUGAR`.
- **3, arreglado:** `Nombre` se reemplazó por la función `mostrarNombre`, que no es componente. " vs " se sumó a las Decisiones de `spec.md`.
- **1, pendiente:** suma criterios nuevos, necesita `sdd-mini`.
- Después de los arreglos: `npm test` 4/4, `tsc` sin errores y `npm run e2e` 2/2 pasan.
