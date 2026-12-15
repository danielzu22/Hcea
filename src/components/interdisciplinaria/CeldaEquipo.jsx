import { PencilLine, Users } from 'lucide-react'
import { tieneEquipo } from '../../lib/consulta.js'

// Celda de la columna Equipo, compartida por Consultas interdisciplinarias y
// Agenda del día: "Sin equipo · Asignar" o el chip del equipo + lápiz.
export default function CeldaEquipo({ consulta, nombrePaciente, onAbrirEquipo }) {
  const sinEquipo = !tieneEquipo(consulta)
  // Si alguien ya inició su registro (o firmó), el equipo queda bloqueado.
  const bloqueado = consulta.participantes.some((p) => p.estado !== 'pendiente')

  if (sinEquipo) {
    return (
      <button
        type="button"
        className="btn btn--outline tabla-accion accion-equipo"
        aria-label={`Asignar equipo a la consulta de ${nombrePaciente ?? ''}`}
        onClick={() => onAbrirEquipo(consulta.id)}
      >
        <Users size={14} strokeWidth={2} aria-hidden="true" />
        Sin equipo
        <span className="badge-sin-asignar">Asignar</span>
      </button>
    )
  }

  return (
    <div className="equipo-celda-acciones">
      <span
        className="equipo-nombre-chip"
        title={`Participantes: ${consulta.participantes.map((p) => p.nombre).join(', ')}`}
      >
        <Users size={14} strokeWidth={2} aria-hidden="true" />
        {consulta.equipoAsignadoNombre}
      </span>
      <button
        type="button"
        className="action-btn"
        title={
          bloqueado
            ? 'El equipo no se puede cambiar: el seguimiento ya inició'
            : 'Cambiar equipo'
        }
        aria-label={`Cambiar el equipo de la consulta de ${nombrePaciente ?? ''}`}
        disabled={bloqueado}
        onClick={() => onAbrirEquipo(consulta.id)}
      >
        <PencilLine size={14} strokeWidth={2} aria-hidden="true" />
      </button>
    </div>
  )
}
