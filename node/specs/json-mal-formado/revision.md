# Revisión: JSON mal formado devuelve 400

**Revisor:** agente `revisor` (contexto limpio, solo lectura)
**Resultado:** sin hallazgos bloqueantes.

## Cumplimiento
- HU-1: E2E en `e2e/jsonMalFormado.e2e.test.ts`, con servidor real.
- CA-1, CA-2, CA-3: un test cada uno con su ID en `tests/jsonMalFormado.test.ts`.
- Código en `src/app.ts`: middleware después de las rutas; otros errores siguen por `next(err)` (500 fuera de alcance). Constantes con nombre, sin `any`, `_req`.
- `tasks.md`: T1 a T5 marcadas.

## Hallazgos (todos menores)
1. `null` sin test, aunque la spec y el README dicen que da 400.
2. El middleware de error tiene 4 parámetros (límite general: 3). Express exige esa firma.
3. La regex `/at /i` del test de CA-2 es frágil (daría falso fallo con palabras como "format ").
4. El comentario del middleware en `src/app.ts` es impreciso: va después de las rutas cuyos errores atrapa, no "al final".

## Seguimiento
1. Decisión de la persona: no se agrega test. Verificado a mano con el servidor: `POST /api/partidos` con body `null` dio `400`, `application/json`, `{"error":"El body no es un JSON válido"}`. Anotado en `spec.md` y `README.md`.
2. Se deja como está: excepción impuesta por Express.
3. Corregido: la regex ahora es `/<html|<pre|SyntaxError|\n\s+at /i` (busca líneas de stack).
4. Corregido: el comentario dice que Express solo pasa a un middleware de error los errores de lo registrado antes.

Después de los cambios: `npm test` y `npm run e2e` en verde.
