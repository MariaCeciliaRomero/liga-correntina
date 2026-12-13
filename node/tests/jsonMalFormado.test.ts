import request from 'supertest'
import { describe, expect, it } from 'vitest'
import { app } from '../src/app.js'

const ERROR_JSON = 'El body no es un JSON válido'

function postCrudo(body: string) {
  return request(app).post('/api/partidos').set('Content-Type', 'application/json').send(body)
}

describe('POST /api/partidos con JSON mal formado', () => {
  it('CA-1: responde 400 con { error } en JSON', async () => {
    const res = await postCrudo('{"fecha": 3,')

    expect(res.status).toBe(400)
    expect(res.headers['content-type']).toMatch(/application\/json/)
    expect(res.body).toEqual({ error: ERROR_JSON })
  })

  it('CA-2: no incluye HTML ni el stack del error', async () => {
    const res = await postCrudo('{"fecha": 3,')

    expect(res.text).not.toMatch(/<html|<pre|SyntaxError|\n\s+at /i)
  })

  it('CA-3: rechaza con 400 un JSON válido que no es objeto ("hola")', async () => {
    const res = await postCrudo('"hola"')

    expect(res.status).toBe(400)
    expect(res.headers['content-type']).toMatch(/application\/json/)
    expect(res.body).toEqual({ error: ERROR_JSON })
  })
})
