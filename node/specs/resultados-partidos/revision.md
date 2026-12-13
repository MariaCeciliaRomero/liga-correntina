# Revisión: node / resultados-partidos

**Veredicto:** aprobada con observaciones. No hay bloqueantes.

## CA / HU

| ID | Estado | Test |
|---|---|---|
| HU-1 | Cumplida | `e2e/partidos.e2e.test.ts:21` "HU-1: carga el resultado…" (partido 11, boca-alvear) |
| HU-2 | Cumplida | `e2e/partidos.e2e.test.ts:34` "HU-2: muestra los partidos…" (river: 1, 5, 10) |
| CA-1 | Cumplido | `tests/partidos.test.ts:6`: 200 y el partido 12 completo con los goles |
| CA-2 | Cumplido | `tests/partidos.test.ts:15`: 400 y `{ error }` para el partido 4 ya jugado |
| CA-3 | Cumplido | `tests/partidos.test.ts:26`: ids [1, 6, 9], que incluyen local, visitante y orden por fecha |
| CA-4 | Cumplido | `tests/partidos.test.ts:33`: 404 y `{ error }` |

Lo que se cumple:
- `tasks.md` tiene T1 a T5 marcadas. El orden de T3 antes de T4 no se puede comprobar con los archivos.
- Usa el prefijo `/api` y no hay `any`.
- Los handlers tienen 9 y 4 líneas, todas las funciones tienen menos de 20 y el anidamiento es de 1 nivel como máximo.
- `app.ts` tiene 67 líneas.
- Los status y el formato `{ error }` coinciden con la spec.
- No hay código que exista solo para que pase un test.
- No hay cambios fuera de `node/`.

## Hallazgos

1. **Menor**: en `tests/partidos.test.ts`, faltan tests de casos borde que la spec decide:
   - POST con 404 cuando el partido no existe.
   - POST con 400 por cada validación: falta un campo, goles negativos o no enteros, fecha menor a 1, local igual a visitante, equipo inexistente.
   - GET con un partido sin jugar que aparece con `null`.

   Sugerencia: agregar un test por cada caso.
2. **Menor**: `tests/partidos.test.ts:6` y `e2e/partidos.e2e.test.ts:21` cambian `fixture` y no lo reinician. Si CA-1 se corre dos veces en el mismo proceso (watch o reintento), da 400. Así los tests dependen del estado. Sugerencia: restaurar el partido en un `beforeEach`/`afterEach`, o exportar una función que reinicie el fixture.
3. **Menor**: en `src/app.ts:60`, el handler hace la actualización con `Object.assign`. El estándar pide que el handler no tenga lógica adentro. Sugerencia: pasarla a una función `cargarResultado(partido, body)`.
4. **Menor**: hay un número mágico y un texto que repite una constante:
   - `src/app.ts:32` usa `0` como mínimo de goles. Sugerencia: crear la constante `GOLES_MINIMOS = 0`.
   - `src/app.ts:31` escribe "1" a mano en el mensaje, aunque existe `FECHA_MINIMA`. Sugerencia: armar el mensaje con la constante.
5. **Menor**: `src/app.ts:9` hace una copia superficial (`[...partidos]`), así que `Object.assign` también cambia los objetos del JSON importado. Sugerencia: copiar cada partido con `partidos.map((p) => ({ ...p }))`.
6. **Menor**: los handlers están en `app.ts` y no en `<recurso>.routes.ts`, como pide `node.md`. El plan lo justifica porque el README del módulo lo pide así. Solo queda anotado.
7. **Menor**: en `README.md:9-10`, el pedido original sigue mostrando `/partidos` sin `/api`. La sección "Implementado" (líneas 28-33) está bien. Sugerencia: aclarar que las rutas finales llevan `/api`.

## Seguimiento

Arreglados (sin cambio de comportamiento; `npm test` 5/5 y `npm run e2e` 3/3 en verde):
- 3: la actualización pasó a `cargarResultado(partido, resultado)`; el handler solo la llama.
- 4: constante `GOLES_MINIMOS`; los mensajes usan `FECHA_MINIMA` y `GOLES_MINIMOS`.
- 5: `fixture` copia cada partido (`partidos.map((partido) => ({ ...partido }))`).
- 7: el README aclara que las rutas implementadas llevan `/api`.

Pendientes:
- 1: tests de casos borde (404 del POST, cada 400, partido sin jugar con `null`). Cambia tests: requiere OK.
- 2: reiniciar `fixture` entre tests. Cambia tests: requiere OK.
- 6: handlers en `app.ts` y no en `<recurso>.routes.ts`; se mantiene por pedido del README.
- JSON mal formado devuelve HTML en vez de `{ error }` (anotado en la spec; necesita su propia spec y test en rojo).
