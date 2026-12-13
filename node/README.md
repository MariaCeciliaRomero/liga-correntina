# Node: resultados y partidos

**Pedido:** "Quiero cargar resultados y consultar los partidos de un equipo."

## Los 2 endpoints

| Endpoint | Para qué |
|---|---|
| `POST /partidos` | Cargar el resultado de un partido |
| `GET /equipos/{id}/partidos` | Ver los partidos de un equipo |

Las rutas implementadas llevan el prefijo `/api` (ver "Implementado" abajo).

Forma de un partido:

```json
{ "id": 1, "fecha": 1, "local": "camba-cua", "visitante": "river", "golesLocal": 2, "golesVisitante": 1 }
```

Los datos se guardan en memoria.

- Dónde: los dos endpoints en `src/app.ts`.
- Ejemplo a seguir: `GET /equipos` y `tests/equipos.test.ts`.
- E2E: en `e2e/`. Una sola prueba: cargar un resultado y verlo al consultar el equipo.

El pedido está incompleto a propósito: descubrí qué falta decidir.

Probar a mano: `npm run dev` (puerto 3000)

## Implementado: resultados y partidos

- `POST /api/partidos`: completa un partido sin jugar, buscándolo por `fecha` + `local` + `visitante`. Da 200 con el partido; 404 si no existe; 400 si ya tiene resultado o el body no es válido.
- `GET /api/equipos/:id/partidos`: devuelve los partidos del equipo ordenados por fecha. Da 404 si el equipo no existe.
- Probar: `npm test`, `npm run e2e`, o `npm run dev` y luego `curl localhost:3000/api/equipos/sportivo/partidos`.
- Spec: `specs/resultados-partidos/`.

## Implementado: JSON mal formado

- Un body que no es JSON válido (o es JSON pero no objeto, como `"hola"` o `null`; `null` verificado a mano, sin test) da `400 { "error": "El body no es un JSON válido" }` en JSON, sin HTML ni stack. Cubre todas las rutas.
- Probar: `npm test`, `npm run e2e`, o `npm run dev` y `curl -i -X POST localhost:3000/api/partidos -H "Content-Type: application/json" -d "{\"fecha\": 3,"`.
- Spec: `specs/json-mal-formado/`.
