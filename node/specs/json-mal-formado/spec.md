# JSON mal formado devuelve 400

**Módulo:** node
**Estado:** implementada

## Problema
Un body con JSON mal formado en `POST /api/partidos` devuelve HTML con el error interno del parser en vez de `400 { error }`.

## Decisiones
- Middleware de errores global en `src/app.ts` (cubre cualquier ruta con body).
- Respuesta: `400`, JSON, `{ "error": "El body no es un JSON válido" }`, sin stack ni detalles del parser.
- El fixture no se modifica cuando el body es inválido (sin test: el error corta antes del handler).
- Supuesto: `"hola"` y `null` (JSON válido pero no objeto) los rechaza el parser estricto y caen en el mismo caso. `"hola"` lo cubre CA-3; `null` está verificado a mano, sin test. `[]` no: ya da 400 "Faltan campos del resultado".

## Historias de usuario

| ID | Como | Quiero | Para |
|---|---|---|---|
| HU-1 | cliente de la API | recibir un 400 en JSON si mando JSON roto | entender el error sin ver detalles internos |

## Criterios de aceptación

| ID | Historia | Dado | Cuando | Entonces |
|---|---|---|---|---|
| CA-1 | HU-1 | un body `{"fecha": 3,` con `Content-Type: application/json` | hago `POST /api/partidos` | responde 400 con `{ "error": "El body no es un JSON válido" }` en JSON |
| CA-2 | HU-1 | un body mal formado | hago `POST /api/partidos` | la respuesta no incluye HTML ni el stack del error |
| CA-3 | HU-1 | el body `"hola"` (JSON válido pero no objeto) | hago `POST /api/partidos` | responde 400 con `{ "error": "El body no es un JSON válido" }` en JSON |

## Fuera de alcance
- Otros errores internos (500) que no sean de parseo de JSON.
- Body vacío (ya da 400 "Faltan campos").
