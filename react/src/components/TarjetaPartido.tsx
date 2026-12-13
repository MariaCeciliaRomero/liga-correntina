import type { Equipo, Partido } from '../types'

type Resultado = 'local' | 'visitante' | 'empate' | 'pendiente'

const TEXTO_EMPATE = 'Empate'
const TEXTO_POR_JUGAR = 'Por jugar'
const TEXTO_GANO = 'Ganó'
const TEXTO_FECHA = 'Fecha'
const SEPARADOR_SIN_JUGAR = ' vs '

export function calcularResultado({ golesLocal, golesVisitante }: Partido): Resultado {
  if (golesLocal === null || golesVisitante === null) return 'pendiente'
  if (golesLocal === golesVisitante) return 'empate'
  return golesLocal > golesVisitante ? 'local' : 'visitante'
}

export function nombreDeEquipo(id: string, equipos: Equipo[]): string {
  return equipos.find((equipo) => equipo.id === id)?.nombre ?? id
}

function mostrarNombre(nombre: string, esGanador: boolean) {
  return esGanador ? <strong>{nombre}</strong> : <span>{nombre}</span>
}

export function TarjetaPartido({ partido, equipos }: { partido: Partido; equipos: Equipo[] }) {
  const resultado = calcularResultado(partido)
  const local = nombreDeEquipo(partido.local, equipos)
  const visitante = nombreDeEquipo(partido.visitante, equipos)
  const esPendiente = resultado === 'pendiente'
  const marcador = esPendiente ? SEPARADOR_SIN_JUGAR : ` ${partido.golesLocal} - ${partido.golesVisitante} `
  const estado = {
    local: `${TEXTO_GANO} ${local}`,
    visitante: `${TEXTO_GANO} ${visitante}`,
    empate: TEXTO_EMPATE,
    pendiente: TEXTO_POR_JUGAR,
  }[resultado]

  return (
    <article>
      <p>{TEXTO_FECHA} {partido.fecha}</p>
      <p>
        {mostrarNombre(local, resultado === 'local')}
        {marcador}
        {mostrarNombre(visitante, resultado === 'visitante')}
      </p>
      <p>{estado}</p>
    </article>
  )
}
