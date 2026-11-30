// Barra de pestañas del sistema, arriba del cabezal.
// Es sólo estética: los tabs no navegan a ningún lado.
const TABS = [
  'Capacitación',
  'HISTORIA CLINICA',
  'REGISTROS MEDICOS',
  'MOTOR DE ALERTAS',
  'AUDITORIA',
  'BANDEJAS',
  'BACKEND',
  'INDICADORES',
  'INDICADORES',
  'NOTIFICACIONES',
  'ACTIVIDAD DOCENTE',
  'FARMACIA',
]

export default function TabsSistema() {
  return (
    <nav className="tabs-sistema" aria-label="Secciones del sistema">
      <div className="tabs-sistema__inner">
        {TABS.map((tab, indice) => (
          <button
            key={`${tab}-${indice}`}
            type="button"
            className={`tabs-sistema__tab ${tab === 'HISTORIA CLINICA' ? 'is-active' : ''}`}
          >
            {tab}
          </button>
        ))}
      </div>
    </nav>
  )
}
