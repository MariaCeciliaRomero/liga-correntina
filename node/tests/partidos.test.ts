import request from 'supertest'
import { describe, expect, it } from 'vitest'
import { app } from '../src/app.js'

describe('POST /api/partidos', () => {
  it('CA-1: completa un partido sin jugar y devuelve 200', async () => {
    const resultado = { fecha: 3, local: 'sportivo', visitante: 'curupay', golesLocal: 2, golesVisitante: 0 }

    const res = await request(app).post('/api/partidos').send(resultado)

    expect(res.status).toBe(200)
    expect(res.body).toEqual({ id: 12, ...resultado })
  })

  it('CA-2: rechaza con 400 un partido que ya tiene resultado', async () => {
    const resultado = { fecha: 1, local: 'curupay', visitante: 'sportivo', golesLocal: 1, golesVisitante: 1 }

    const res = await request(app).post('/api/partidos').send(resultado)

    expect(res.status).toBe(400)
    expect(res.body).toHaveProperty('error')
  })
})

describe('GET /api/equipos/:id/partidos', () => {
  it('CA-3: devuelve los partidos del equipo ordenados por fecha', async () => {
    const res = await request(app).get('/api/equipos/camba-cua/partidos')

    expect(res.status).toBe(200)
    expect(res.body.map((p: { id: number }) => p.id)).toEqual([1, 6, 9])
  })

  it('CA-4: devuelve 404 si el equipo no existe', async () => {
    const res = await request(app).get('/api/equipos/xxx/partidos')

    expect(res.status).toBe(404)
    expect(res.body).toHaveProperty('error')
  })
})
