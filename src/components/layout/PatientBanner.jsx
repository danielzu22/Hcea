import { useState } from 'react'
import { CalendarDays, ClipboardList, FolderUser, HeartPulse, Pill, UserRound } from 'lucide-react'
import ModalAgendaFutura from '../interdisciplinaria/ModalAgendaFutura.jsx'
import Icon from '../ui/Icon.jsx'

// Cabezal de la aplicación. En las pantallas generales muestra hospital, fecha
// y accesos rápidos; en la ficha del paciente muestra sus datos.
export default function PatientBanner({ paciente = null }) {
  const [agendaAbierta, setAgendaAbierta] = useState(false)

  const acciones = [
    { Icono: CalendarDays, label: 'Agenda Futura', onClick: () => setAgendaAbierta(true) },
    { Icono: Pill, label: 'Mis Prescripciones' },
    { Icono: UserRound, label: 'Gestiones Especiales' },
  ]

  const accionesPaciente = [
    { Icono: ClipboardList, label: 'Documentos del paciente' },
    { Icono: FolderUser, label: 'Carpeta del paciente' },
    { Icono: HeartPulse, label: 'Antecedentes de salud' },
  ]

  if (paciente) {
    return (
      <div className="patient-banner patient-banner--paciente">
        <div className="container">
          <div className="patient-banner__inner patient-banner__inner--paciente">
            <div className="patient-banner__info patient-banner__info--paciente">
              <Icon nombre="Usuario" alt="" className="patient-banner__paciente-icono" />
              <span className="patient-banner__name">{paciente.nombre}</span>
              <span className="patient-banner__data">CI: {paciente.ci || '—'}</span>
              <span className="patient-banner__data">{paciente.edad} años</span>
              <span className="patient-banner__data">{paciente.sexo}</span>
            </div>

            <div className="patient-banner__actions">
              {accionesPaciente.map(({ Icono, label }) => (
                <button
                  key={label}
                  type="button"
                  className="patient-banner__accion"
                  title={label}
                  aria-label={label}
                >
                  <span className="patient-banner__accion-icono">
                    <Icono size={20} strokeWidth={2} aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="patient-banner">
        <div className="container">
          <div className="patient-banner__inner">
            <div className="patient-banner__info">
              <span className="patient-banner__hospital">HOSPITAL DEL CERRO</span>
              <span className="patient-banner__fecha">30/11/26</span>
            </div>

            <div className="patient-banner__actions">
              {acciones.map(({ Icono, label, onClick }) => (
                <button
                  key={label}
                  type="button"
                  className="patient-banner__accion"
                  onClick={onClick}
                >
                  <span className="patient-banner__accion-icono">
                    <Icono size={20} strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="patient-banner__accion-label">{label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {agendaAbierta ? <ModalAgendaFutura onCerrar={() => setAgendaAbierta(false)} /> : null}
    </>
  )
}
