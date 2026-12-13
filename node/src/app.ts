import express from 'express'
import equipos from './data/equipos.json' with { type: 'json' }
import partidos from './data/partidos.json' with { type: 'json' }

export const app = express()
app.use(express.json())

// Partidos en memoria: se reinician al reiniciar el servidor.
// Copia cada partido para no modificar el JSON importado.
export const fixture = partidos.map((partido) => ({ ...partido }))

app.get('/equipos', (_req, res) => {
  res.json(equipos)
})

type Partido = (typeof fixture)[number]
type Resultado = Omit<Partido, 'id'>

const CAMPOS_RESULTADO = ['fecha', 'local', 'visitante', 'golesLocal', 'golesVisitante'] as const
const FECHA_MINIMA = 1
const GOLES_MINIMOS = 0

function esEquipo(id: unknown): boolean {
  return equipos.some((equipo) => equipo.id === id)
}

function esEnteroDesde(valor: unknown, minimo: number): boolean {
  return Number.isInteger(valor) && (valor as number) >= minimo
}

function validarResultado(body: Record<string, unknown>): string | null {
  if (CAMPOS_RESULTADO.some((campo) => body[campo] === undefined)) return 'Faltan campos del resultado'
  if (!esEnteroDesde(body.fecha, FECHA_MINIMA)) return `La fecha debe ser un entero mayor o igual a ${FECHA_MINIMA}`
  if (!esEnteroDesde(body.golesLocal, GOLES_MINIMOS) || !esEnteroDesde(body.golesVisitante, GOLES_MINIMOS)) {
    return `Los goles deben ser enteros mayores o iguales a ${GOLES_MINIMOS}`
  }
  if (body.local === body.visitante) return 'Local y visitante deben ser distintos'
  if (!esEquipo(body.local) || !esEquipo(body.visitante)) return 'El equipo no existe'
  return null
}

function buscarPartido(resultado: Resultado): Partido | undefined {
  return fixture.find(
    (p) => p.fecha === resultado.fecha && p.local === resultado.local && p.visitante === resultado.visitante,
  )
}

function tieneResultado(partido: Partido): boolean {
  return partido.golesLocal !== null || partido.golesVisitante !== null
}

function cargarResultado(partido: Partido, resultado: Resultado): Partido {
  partido.golesLocal = resultado.golesLocal
  partido.golesVisitante = resultado.golesVisitante
  return partido
}

function buscarPartidosDeEquipo(id: string): Partido[] {
  return fixture.filter((p) => p.local === id || p.visitante === id).sort((a, b) => a.fecha - b.fecha)
}

app.post('/api/partidos', (req, res) => {
  const error = validarResultado(req.body ?? {})
  if (error) return void res.status(400).json({ error })
  const partido = buscarPartido(req.body as Resultado)
  if (!partido) return void res.status(404).json({ error: 'El partido no existe' })
  if (tieneResultado(partido)) return void res.status(400).json({ error: 'El partido ya tiene resultado' })
  res.json(cargarResultado(partido, req.body as Resultado))
})

app.get('/api/equipos/:id/partidos', (req, res) => {
  if (!esEquipo(req.params.id)) return void res.status(404).json({ error: 'El equipo no existe' })
  res.json(buscarPartidosDeEquipo(req.params.id))
})

const ERROR_JSON_INVALIDO = 'El body no es un JSON válido'
const TIPO_ERROR_PARSEO = 'entity.parse.failed'

function esErrorDeParseo(err: unknown): boolean {
  return typeof err === 'object' && err !== null && (err as { type?: unknown }).type === TIPO_ERROR_PARSEO
}

// Va después de las rutas: Express solo pasa a un middleware de error los errores de lo registrado antes.
app.use((err: unknown, _req: express.Request, res: express.Response, next: express.NextFunction) => {
  if (!esErrorDeParseo(err)) return next(err)
  res.status(400).json({ error: ERROR_JSON_INVALIDO })
})
