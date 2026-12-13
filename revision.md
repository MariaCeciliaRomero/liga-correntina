# Revisión de la tarea SDD

Dos tareas hechas con `/sdd-mini`: **node** (la elegida) y **react** (la obligatoria al elegir node).
Cada una tiene su revisión completa, hecha por el agente `revisor` contra la spec, `general.md` y el estándar del módulo.

| Módulo | Tarea | Spec | Revisión | Veredicto |
|---|---|---|---|---|
| node | Cargar resultado y partidos de un equipo | [spec.md](node/specs/resultados-partidos/spec.md) | [revision.md](node/specs/resultados-partidos/revision.md) | Aprobada con observaciones, sin bloqueantes |
| react | Tarjeta de resultado de un partido | [spec.md](react/specs/tarjeta-partido/spec.md) | [revision.md](react/specs/tarjeta-partido/revision.md) | OK, sin bloqueantes |

## Estándares que cambié

- **node:** prefijo `/api` en las URLs, handlers de 10 líneas como máximo y un test del 404 en todo endpoint que recibe un id.
- **react:** componentes de 40 líneas como máximo, 3 props como máximo, lo importante no se comunica solo con color, y si falta un dato se muestra un texto (nunca vacío ni `null`).

## Decisiones durante el flujo

- **node:** los partidos de la fecha 3 tenían los goles en `null`. Decidí que `POST /api/partidos` complete el partido programado en vez de crear uno nuevo, para no tener el mismo partido dos veces.
- **react:** el agente propuso un segundo componente (`ListaPartidos`) en el mismo archivo. Lo rechacé porque rompe "un componente por archivo", y la lista la arma `App.tsx`.

## Pendientes

- **node:** faltan tests de casos borde (404 de partido inexistente y validaciones de 400). Un body con JSON mal formado devuelve HTML en vez de `{ error }`. Los dos necesitan su propio `/sdd-mini`.
- **react:** faltan tests de casos borde (victoria del visitante, empate sin negrita, equipo inexistente). También necesitan `/sdd-mini`.

## Comentarios para la clase

- **El grill no encuentra todo.** Las preguntas fueron buenas, pero lo más importante de node (los partidos de la fecha 3 con goles en `null`) apareció recién al armar la spec. Si se aprobaba así, el POST creaba un partido duplicado. Esa decisión cambió el diseño entero.
- **Revisar las preguntas contra los datos sirvió.** El agente dijo que `"boca"` no existía en `equipos.json`, pero era Boca Juniors (no confundir con Boca Unidos). Contestando `ok` sin mirar, la spec arrancaba con un supuesto falso.
- **La prueba a mano encontró lo que los tests no.** Probando casos extra vi que un body con JSON mal formado devuelve una página HTML con el error interno, en vez de `{ error }`. Ningún test lo cubría y quedó como pendiente.
- **Los estándares propios se usaron de verdad.** La regla del 404 se volvió un criterio (CA-4 de node), y la de "un componente por archivo" me sirvió para rechazar la propuesta de `ListaPartidos`. Escribirlos antes hizo que fuera fácil decir que no.
- **El tope de 4 criterios dejó casos borde sin test.** Ayuda a que entre en el tiempo, pero los dos revisores marcaron lo mismo: validaciones y casos borde decididos en la spec que ningún test prueba.
- **El revisor no puede ver todo con los archivos.** No puede comprobar que la prueba a mano fue antes del E2E. Además, en react, la primera vez no guardó `revision.md` y lo tuve que pedir de nuevo. Revisar lo que entrega el revisor también es parte del trabajo.
- **Los cambios de estilo directos estuvieron bien separados.** Las tarjetas sin borde y los textos sin constante se arreglaron sin spec, como dice `AGENTS.md`. Lo que cambiaba comportamiento quedó como pendiente para otro `/sdd-mini`.
