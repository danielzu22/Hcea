import { useState } from 'react'
import { CalendarDays, Pill, UserRound } from 'lucide-react'
import ModalAgendaFutura from '../interdisciplinaria/ModalAgendaFutura.jsx'

// Cabezal de la aplicación: hospital, fecha y accesos rápidos.
// "Agenda Futura" abre el popup de próximas agendas; los demás accesos
// son sólo estéticos por ahora.
export default function PatientBanner() {
  const [agendaAbierta, setAgendaAbierta] = useState(false)

  const acciones = [
    { Icono: CalendarDays, label: 'Agenda Futura', onClick: () => setAgendaAbierta(true) },
    { Icono: Pill, label: 'Mis Prescripciones' },
    { Icono: UserRound, label: 'Gestiones Especiales' },
  ]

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
