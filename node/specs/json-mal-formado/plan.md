# Plan: JSON mal formado devuelve 400

**Módulo:** node
**Spec:** `spec.md`

## Archivo de código
- `src/app.ts`

## Enfoque
- Agregar al final de `app.ts` un middleware de errores de Express (4 parámetros).
- Si el error es de parseo de JSON (`type === 'entity.parse.failed'`), responde 400 con el mensaje constante.
- Si no, lo pasa a `next(err)` (comportamiento actual).

## Estándares que aplican
- Error `{ "error": "mensaje en español" }`, texto en constante con nombre, sin `any`, `_req` sin usar.

## Riesgos y casos borde
- El middleware debe registrarse después de las rutas.
- Tipar el error sin `any` (chequear `type` sobre `unknown`).
