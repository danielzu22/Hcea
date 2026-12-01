import { useState } from 'react'
import { Trash2, Users } from 'lucide-react'
import Modal from '../ui/Modal.jsx'
import Icon from '../ui/Icon.jsx'
import Select from '../ui/Select.jsx'
import { usarDb } from '../../store/db.js'

// Popup de asignación de equipo para un paciente de la agenda.
// Mismo comportamiento que el de Consultas Interdisciplinarias: muestra el
// equipo actual con "Quitar equipo" o, si no hay, el botón "Asignar equipo".
export default function ModalEquipoPaciente({
  paciente,
  equipoActual,
  onAsignar,
  onQuitar,
  onCerrar,
}) {
  const db = usarDb()
  const [mostrandoSelector, setMostrandoSelector] = useState(false)

  const equiposGuardados = (db.equipos ?? []).filter(
    (equipo) => equipo.propietario === db.usuario,
  )
  const opcionesEquipo = [
    { value: '', label: 'Elegir un equipo...' },
    ...equiposGuardados.map((equipo) => ({ value: equipo.id, label: equipo.nombre })),
  ]

  function asignar(equipoId) {
    const equipo = equiposGuardados.find((item) => item.id === equipoId)
    if (!equipo) return
    onAsignar(equipo)
    setMostrandoSelector(false)
  }

  return (
    <Modal
      abierto
      onCerrar={onCerrar}
      ariaLabel="Equipo del paciente"
      className="modal-criterios modal-criterios--equipo-consulta"
      backdropClassName="modal-backdrop--superior"
    >
      <div className="modal-criterios__header">
        <div className="modal-criterios__title">
          <span className="modal-criterios__title-icono" aria-hidden="true">
            <Users size={24} strokeWidth={2} />
          </span>
          <span>Equipo · {paciente.nombre}</span>
        </div>
        <button type="button" className="modal-criterios__close" aria-label="Cerrar" onClick={onCerrar}>
          <Icon nombre="Cerrar_bold" alt="Cerrar" />
        </button>
      </div>

      <div className="modal-criterios__body">
        {equipoActual && !mostrandoSelector ? (
          <div className="equipo-consulta-actual">
            <span className="equipo-nombre-chip">
              <Users size={14} strokeWidth={2} aria-hidden="true" />
              {equipoActual.nombre}
            </span>
            <button
              type="button"
              className="btn btn--outline"
              onClick={() => {
                onQuitar()
                setMostrandoSelector(false)
              }}
            >
              <Trash2 size={15} strokeWidth={2} aria-hidden="true" />
              Quitar equipo
            </button>
          </div>
        ) : null}

        {!equipoActual && !mostrandoSelector ? (
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => setMostrandoSelector(true)}
          >
            <Users size={15} strokeWidth={2} aria-hidden="true" />
            Asignar equipo
          </button>
        ) : null}

        {mostrandoSelector ? (
          <div className="equipo-consulta-selector">
            <Select
              ariaLabel="Asignar equipo"
              valor=""
              opciones={opcionesEquipo}
              placeholder="Elegir un equipo..."
              onChange={asignar}
            />
          </div>
        ) : null}
      </div>

      <div className="modal-criterios__footer">
        <span />
        <div className="modal-criterios__actions">
          <button
            type="button"
            className="modal-criterios__btn modal-criterios__btn--confirm"
            onClick={onCerrar}
          >
            Listo
          </button>
        </div>
      </div>
    </Modal>
  )
}
