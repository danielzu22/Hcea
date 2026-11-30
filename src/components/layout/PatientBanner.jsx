import { CalendarDays, Pill, UserRound } from 'lucide-react'

// Cabezal de la aplicación: hospital, fecha y accesos rápidos.
// Es sólo estético: los accesos no navegan a ningún lado por ahora.
const ACCIONES = [
  { Icono: CalendarDays, label: 'Agenda Futura' },
  { Icono: Pill, label: 'Mis Prescripciones' },
  { Icono: UserRound, label: 'Gestiones Especiales' },
]

export default function PatientBanner() {
  return (
    <div className="patient-banner">
      <div className="container">
        <div className="patient-banner__inner">
          <div className="patient-banner__info">
            <span className="patient-banner__hospital">HOSPITAL DEL CERRO</span>
            <span className="patient-banner__fecha">30/11/26</span>
          </div>

          <div className="patient-banner__actions">
            {ACCIONES.map(({ Icono, label }) => (
              <button key={label} type="button" className="patient-banner__accion">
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
  )
}
