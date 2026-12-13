# React: tarjeta de resultado

**Pedido:** "Quiero ver cada partido en una tarjeta, y que se note quién ganó."

- Datos: `src/data/partidos.json` y `src/data/equipos.json`.
- Dónde: un componente nuevo `src/components/TarjetaPartido.tsx`, mostrado en `src/App.tsx`.
- Ejemplo a seguir: `src/components/ListaEquipos.tsx` y su test.
- E2E: en `e2e/`.

El pedido está incompleto a propósito: descubrí qué falta decidir.

Probar a mano: `npm run dev`

## Tarjeta de partido (implementada)

Cada partido se muestra en una tarjeta (`TarjetaPartido`) con fecha, nombres y marcador.
El ganador va en negrita y con el texto "Ganó …"; si no, "Empate" o "Por jugar".
Spec: `specs/tarjeta-partido/`. Probar: `npm run dev`, `npm test`, `npm run e2e`.
