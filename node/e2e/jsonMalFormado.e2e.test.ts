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

describe('E2E: JSON mal formado', () => {
  it('HU-1: un JSON roto en POST /api/partidos da 400 { error } en JSON', async () => {
    const res = await fetch(`${url}/api/partidos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{"fecha": 3,',
    })

    expect(res.status).toBe(400)
    expect(res.headers.get('content-type')).toMatch(/application\/json/)
    expect(await res.json()).toEqual({ error: 'El body no es un JSON válido' })
  })
})
