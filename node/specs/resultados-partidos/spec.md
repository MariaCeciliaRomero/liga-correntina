# Resultados y partidos de un equipo

**Módulo:** node
**Estado:** implementada

## Problema
Hoy no se pueden cargar resultados ni ver los partidos de un equipo.

## Decisiones
- Rutas: `POST /api/partidos` y `GET /api/equipos/:id/partidos`. `GET /equipos` no cambia.
- El POST completa un partido existente: busca por `fecha` + `local` + `visitante` y carga `golesLocal` y `golesVisitante`. Responde 200 con el partido actualizado.
- Da 404 `{ error }` si no existe ese partido, y 400 `{ error }` si ya tiene resultado (goles distintos de `null`).
- Da 400 `{ error }` si: falta un campo, los goles no son enteros ≥ 0, `fecha` no es entera ≥ 1, local = visitante o un equipo no existe en `equipos.json`.
- GET: los partidos donde el equipo juega de local o de visitante, ordenados por `fecha` ascendente. 404 `{ error }` si el equipo no existe; `[]` si no tiene partidos.
- Supuesto: los partidos sin jugar (goles `null`) aparecen en el GET tal cual, con `null`.

## Historias de usuario

| ID | Como | Quiero | Para |
|---|---|---|---|
| HU-1 | organizador | cargar el resultado de un partido programado | que quede registrado |
| HU-2 | hincha | ver los partidos de un equipo | seguir su campaña |

## Criterios de aceptación

| ID | Historia | Dado | Cuando | Entonces |
|---|---|---|---|---|
| CA-1 | HU-1 | el partido sin jugar fecha 3 `sportivo`-`curupay` | hago POST /api/partidos con sus goles | 200 y el partido con los goles cargados |
| CA-2 | HU-1 | el partido ya jugado fecha 1 `curupay`-`sportivo` | hago POST /api/partidos con goles | 400 con `{ error }` |
| CA-3 | HU-2 | el equipo `camba-cua` | hago GET /api/equipos/camba-cua/partidos | 200, sus partidos (local y visitante) ordenados por fecha |
| CA-4 | HU-2 | un id de equipo que no existe | hago GET /api/equipos/xxx/partidos | 404 con `{ error }` |

## Fuera de alcance
- Crear partidos nuevos, corregir un resultado ya cargado, borrar.
- Persistir fuera de memoria.

## Pendientes
- Un body con JSON mal formado devuelve HTML en vez de `{ error }`.
