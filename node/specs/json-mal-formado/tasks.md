# Tareas: JSON mal formado devuelve 400

**Módulo:** node
**Plan:** `plan.md`

Marcá `[x]` al terminar cada una. Orden fijo: rojo, verde, prueba humana, E2E, cierre.

- [x] T1 **Rojo**: `tests/jsonMalFormado.test.ts` con CA-1, CA-2, CA-3. Correr: fallan.
- [x] T2 **Verde**: middleware de errores en `src/app.ts`. Correr: pasan. Decir cómo probarlo a mano.
- [x] T3 **Prueba humana** (persona): curl con JSON roto y ver 400 JSON. **PARAR hasta el OK.**
- [x] T4 **E2E**: HU-1 en `e2e/jsonMalFormado.e2e.test.ts`. Correr: pasa.
- [x] T5 **Cierre**: README del módulo, spec a `implementada`, resumen.
