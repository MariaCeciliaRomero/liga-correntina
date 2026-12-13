# Plan: Resultados y partidos de un equipo

**Módulo:** node
**Spec:** `spec.md`

## Archivo de código
- `src/app.ts` (así lo pide el README del módulo)

## Enfoque
- Dos handlers cortos en `app.ts` sobre el `fixture` en memoria.
- `validarResultado(body)` devuelve un mensaje de error o `null`; `buscarPartido(body)` encuentra el partido por fecha + local + visitante.
- Una función `buscarPartidosDeEquipo(id)` que filtra y ordena por fecha.

## Estándares que aplican
- Prefijo `/api`, status 200/400/404, error `{ error }`, handler ≤ 10 líneas, sin `any`, funciones ≤ 20 líneas.

## Riesgos y casos borde
- Los tests comparten el `fixture` en memoria: CA-1 y CA-2 usan partidos sin `camba-cua`, para no afectar a CA-3.
