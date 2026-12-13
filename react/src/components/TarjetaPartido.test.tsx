import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { Equipo, Partido } from '../types'
import { TarjetaPartido } from './TarjetaPartido'

const equipos: Equipo[] = [
  { id: 'camba-cua', nombre: 'Camba Cuá FC' },
  { id: 'river', nombre: 'River Plate' },
]

const base: Partido = {
  id: 1,
  fecha: 1,
  local: 'camba-cua',
  visitante: 'river',
  golesLocal: 2,
  golesVisitante: 1,
}

describe('TarjetaPartido', () => {
  it('CA-1: muestra fecha, marcador, nombres y el ganador en negrita con "Ganó"', () => {
    render(<TarjetaPartido partido={base} equipos={equipos} />)

    expect(screen.getByRole('article')).toHaveTextContent('Fecha 1')
    expect(screen.getByRole('article')).toHaveTextContent('Camba Cuá FC 2 - 1 River Plate')
    expect(screen.getByRole('article')).toHaveTextContent('Ganó Camba Cuá FC')
    expect(screen.getByText('Camba Cuá FC', { selector: 'strong' })).toBeInTheDocument()
  })

  it('CA-2: en un empate dice "Empate" y no "Ganó"', () => {
    render(<TarjetaPartido partido={{ ...base, golesLocal: 1, golesVisitante: 1 }} equipos={equipos} />)

    expect(screen.getByRole('article')).toHaveTextContent('Empate')
    expect(screen.getByRole('article')).not.toHaveTextContent('Ganó')
  })

  it('CA-3: sin jugar dice "Por jugar", sin "null" ni "Ganó"', () => {
    render(<TarjetaPartido partido={{ ...base, golesLocal: null, golesVisitante: null }} equipos={equipos} />)

    const tarjeta = screen.getByRole('article')
    expect(tarjeta).toHaveTextContent('Por jugar')
    expect(tarjeta).not.toHaveTextContent('null')
    expect(tarjeta).not.toHaveTextContent('Ganó')
  })
})
