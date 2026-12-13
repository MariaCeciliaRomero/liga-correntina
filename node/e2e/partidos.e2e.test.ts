import type { AddressInfo } from 'node:net'
import type { Server } from 'node:http'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { app } from '../src/app.js'

let server: Server
let url: string

beforeAll(async () => {
  await new Promise<void>((listo) => {
    server = app.listen(0, () => listo())
  })
  url = `http://localhost:${(server.address() as AddressInfo).port}`
})

afterAll(() => {
  server.close()
})

describe('E2E: resultados y partidos', () => {
  it('HU-1: carga el resultado de un partido programado', async () => {
    const resultado = { fecha: 3, local: 'boca', visitante: 'alvear', golesLocal: 1, golesVisitante: 3 }

    const res = await fetch(`${url}/api/partidos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(resultado),
    })

    expect(res.status).toBe(200)
    expect(await res.json()).toEqual({ id: 11, ...resultado })
  })

  it('HU-2: muestra los partidos de un equipo', async () => {
    const res = await fetch(`${url}/api/equipos/river/partidos`)

    expect(res.status).toBe(200)
    expect((await res.json()).map((p: { id: number }) => p.id)).toEqual([1, 5, 10])
  })
})
