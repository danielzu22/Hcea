import { Link, useParams } from 'react-router-dom'
import {
  Baby,
  BriefcaseMedical,
  CalendarCheck,
  ChevronRight,
  FolderUser,
  House,
  Search,
  TriangleAlert,
  Users,
} from 'lucide-react'
import SampleShell from '../../components/layout/SampleShell.jsx'
import SeccionFicha from '../../components/agenda/SeccionFicha.jsx'
import GestacionActual from '../../components/agenda/GestacionActual.jsx'
import { usarDb } from '../../store/db.js'
import { edadGestacionalPorFum } from '../../lib/embarazo.js'
import {
  ANTECEDENTES_FAMILIARES,
  ANTECEDENTES_PERSONALES,
  CONTROLES_EMBARAZO,
  GESTACION,
  PROBLEMAS_ACTIVOS,
  SUCESOS_VITALES,
  ULTIMA_CONSULTA,
} from '../../data/resumenClinico.js'

function ListaClinica({ items, conIcono = false }) {
  return (
    <ul className="ficha-lista">
      {items.map((item, indice) => (
        <li key={`${item}-${indice}`} className="ficha-lista__item">
          {conIcono ? (
            <span className="ficha-lista__icono" aria-hidden="true">
              <Search size={11} strokeWidth={2.5} />
            </span>
          ) : null}
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

function Dato({ label, ancho = false, children }) {
  return (
    <div className={`ficha-dato ${ancho ? 'ficha-dato--ancho' : ''}`}>
      <span className="ficha-dato__label">{label}</span>
      <span className="ficha-dato__valor">{children}</span>
    </div>
  )
}

// Resumen del paciente (Historia clínica): pantalla que se abre al hacer clic
// en el nombre de un paciente en la Agenda del día.
export default function HistoriaPaciente() {
  const { id } = useParams()
  const db = usarDb()
  const paciente = db.pacientes.find((item) => item.id === id)

  if (!paciente) {
    return (
      <SampleShell>
        <div className="content-card">
          <div className="empty-state">
            <div className="empty-state__title">No encontramos ese paciente</div>
            <div className="empty-state__hint">
              Puede que se haya eliminado desde otra pestaña del navegador.
            </div>
            <Link
              to="/agenda"
              className="btn btn--outline"
              style={{ marginTop: '1.6rem' }}
            >
              Volver a la Agenda del día
            </Link>
          </div>
        </div>
      </SampleShell>
    )
  }

  return (
    <SampleShell paciente={paciente}>
      <div className="ficha-paciente">
        <nav className="ci-breadcrumb ficha-paciente__volver" aria-label="Ubicación">
          <Link to="/agenda" className="ci-breadcrumb__link">
            Agenda del día
          </Link>
          <span className="ci-breadcrumb__sep" aria-hidden="true">
            <ChevronRight size={14} strokeWidth={2} />
          </span>
          <span className="ci-breadcrumb__actual">Resumen del paciente</span>
        </nav>

        <div className="ficha-paciente__grid">
          <SeccionFicha titulo="Problemas activos" Icono={BriefcaseMedical} tono="rojo">
            <ListaClinica items={PROBLEMAS_ACTIVOS} />
          </SeccionFicha>

          <SeccionFicha titulo="Antecedentes personales" Icono={FolderUser} tono="naranja">
            <ListaClinica items={ANTECEDENTES_PERSONALES} conIcono />
          </SeccionFicha>

          <SeccionFicha titulo="Antecedentes familiares" Icono={Users} tono="azul">
            <ListaClinica items={ANTECEDENTES_FAMILIARES} conIcono />
          </SeccionFicha>

          <SeccionFicha titulo="Antecedentes socioeconómicos" Icono={House} tono="verde">
            <p className="ficha-vacio">No hay datos</p>
          </SeccionFicha>

          <SeccionFicha titulo="Suceso vital estresante" Icono={TriangleAlert} tono="gris">
            <ListaClinica items={SUCESOS_VITALES} conIcono />
          </SeccionFicha>

          <SeccionFicha titulo="Mi última consulta" centrada className="ficha-seccion--ancho">
            <table className="ficha-tabla">
              <thead>
                <tr>
                  <th>Fecha</th>
                  <th>Unidad asistencial</th>
                  <th>Consulta actual</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{ULTIMA_CONSULTA.fecha}</td>
                  <td>{ULTIMA_CONSULTA.unidad}</td>
                  <td>{ULTIMA_CONSULTA.consulta}</td>
                </tr>
              </tbody>
            </table>
          </SeccionFicha>

          <SeccionFicha
            titulo="Gestación actual"
            Icono={Baby}
            tono="azul"
            className="ficha-seccion--ancho"
            extra={`Edad gestacional por FUM: ${edadGestacionalPorFum(GESTACION.fum).texto}`}
          >
            <GestacionActual /></SeccionFicha>

          <SeccionFicha
            titulo="Controles de embarazo"
            Icono={CalendarCheck}
            tono="azul"
            className="ficha-seccion--ancho"
          >
            <table className="ficha-tabla">
              <thead>
                <tr>
                  <th>Fecha</th>
                  <th>Profesional</th>
                  <th>Unidad asistencial</th>
                </tr>
              </thead>
              <tbody>
                {CONTROLES_EMBARAZO.map((control, indice) => (
                  <tr key={`${control.fecha}-${indice}`}>
                    <td>{control.fecha}</td>
                    <td>{control.profesional}</td>
                    <td>{control.unidad}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </SeccionFicha>
        </div>
      </div>
    </SampleShell>
  )
}
