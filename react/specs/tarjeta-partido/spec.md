# Tarjeta de partido

**Módulo:** react
**Estado:** implementada

## Problema
Ver cada partido en una tarjeta y que se note quién ganó.

## Decisiones
- Partido sin jugar (goles `null`): se muestra `Local vs Visitante` y "Por jugar", sin resultado ni ganador.
- Empate: texto "Empate", nadie destacado.
- Ganador: nombre en negrita + texto "Ganó" (no solo color).
- Nombres desde `equipos.json`; si el id no existe, se muestra el id.
- Orden del JSON, sin agrupar; cada tarjeta dice "Fecha N".
- Formato: `Local 2 - 1 Visitante`, local a la izquierda.
- Supuesto: la tarjeta es un `<article>`; `App.tsx` hace el map dentro de una lista con `aria-label="Partidos"`.

## Historias de usuario

| ID | Como | Quiero | Para |
|---|---|---|---|
| HU-1 | hincha | ver cada partido en una tarjeta | saber el resultado y quién ganó |

## Criterios de aceptación

| ID | Historia | Dado | Cuando | Entonces |
|---|---|---|---|---|
| CA-1 | HU-1 | Camba Cuá FC 2 - 1 River Plate, fecha 1 | se muestra | dice "Fecha 1", "2 - 1", los nombres, y "Ganó" junto a Camba Cuá FC en negrita |
| CA-2 | HU-1 | un partido 1 - 1 | se muestra | dice "Empate" y no aparece "Ganó" |
| CA-3 | HU-1 | un partido con goles `null` | se muestra | dice "Por jugar", sin "null" ni "Ganó" |

## Fuera de alcance
- Filtros, detalle al hacer clic, tabla de posiciones, agrupar por fecha.
- Cambios a `ListaEquipos`.
- Estado de lista vacía ("No hay partidos").
