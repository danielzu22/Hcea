import { useState } from 'react'
import { Users } from 'lucide-react'
import Modal from '../ui/Modal.jsx'
import Icon from '../ui/Icon.jsx'
import Select from '../ui/Select.jsx'
import { usarDb } from '../../store/db.js'
import { actualizarConsulta } from '../../store/interdisciplinaria.js'

// Asigna un mismo equipo guardado a varias consultas seleccionadas. Las que ya
// tienen seguimiento iniciado no se tocan (el equipo está bloqueado).
export default function ModalAsignarEquipoMultiple({ consultaIds, onCerrar }) {
  const db = usarDb()
  const [equipoId, setEquipoId] = useState('')

  const equiposGuardados = (db.equipos ?? []).filter(
    (equipo) => equipo.propietario === db.usuario,
  )
  const opcionesEquipo = [
    { value: '', label: 'Elegir un equipo...' },
    ...equiposGuardados.map((equipo) => ({ value: equipo.id, label: equipo.nombre })),
  ]

  const consultas = (db.consultas ?? []).filter((consulta) =>
    consultaIds.includes(consulta.id),
  )
  const editables = consultas.filter(
    (consulta) => !consulta.participantes.some((p) => p.estado !== 'pendiente'),
  )
  const bloqueadas = consultas.length - editables.length

  function asignar() {
    const equipo = equiposGuardados.find((item) => item.id === equipoId)
    if (!equipo || editables.length === 0) return

    editables.forEach((consulta) => {
      actualizarConsulta(consulta.id, {
        participantes: equipo.integrantes.map((integrante, indice) => ({
          id: `cp-${Date.now()}-${consulta.id}-${indice}`,
          nombre: integrante.nombre,
          disciplina: integrante.disciplina,
          estado: 'pendiente',
          inicioEn: null,
          firmadoEn: null,
        })),
        disciplinas: [...new Set(equipo.integrantes.map((i) => i.disciplina))],
        equipoAsignadoId: equipo.id,
        equipoAsignadoNombre: equipo.nombre,
      })
    })

    onCerrar()
  }

  return (
    <Modal
      abierto
      onCerrar={onCerrar}
      ariaLabel="Asignar equipo a las consultas seleccionadas"
      className="modal-criterios modal-criterios--equipo-consulta"
    >
      <div className="modal-criterios__header">
        <div className="modal-criterios__title">
          <Users size={20} strokeWidth={2} aria-hidden="true" />
          Asignar equipo
        </div>
        <button type="button" className="modal-criterios__close" aria-label="Cerrar" onClick={onCerrar}>
          <Icon nombre="Cerrar_bold" alt="Cerrar" />
        </button>
      </div>

      <div className="modal-criterios__body">
        <p className="text-muted" style={{ fontSize: '1.2rem', marginBottom: '1.2rem' }}>
          Se va a asignar el equipo a {editables.length} consulta
          {editables.length === 1 ? '' : 's'} seleccionada{editables.length === 1 ? '' : 's'}.
          {bloqueadas > 0
            ? ` ${bloqueadas} con seguimiento iniciado no se modificarán.`
            : ''}
        </p>

        <div className="equipo-consulta-selector">
          <Select
            ariaLabel="Equipo a asignar"
            valor={equipoId}
            opciones={opcionesEquipo}
            placeholder="Elegir un equipo..."
            onChange={setEquipoId}
          />
        </div>
      </div>

      <div className="modal-criterios__footer">
        <span />
        <div className="modal-criterios__actions">
          <button
            type="button"
            className="modal-criterios__btn modal-criterios__btn--cancel"
            onClick={onCerrar}
          >
            Cancelar
          </button>
          <button
            type="button"
            className="modal-criterios__btn modal-criterios__btn--confirm"
            disabled={!equipoId || editables.length === 0}
            onClick={asignar}
          >
            Asignar
          </button>
        </div>
      </div>
    </Modal>
  )
}
