import { Link, useParams } from 'react-router-dom'
import {
  Baby,
  BriefcaseMedical,
  CalendarCheck,
  ChevronRight,
  FolderUser,
  House,
  Info,
  Search,
  TriangleAlert,
  Users,
} from 'lucide-react'
import SampleShell from '../../components/layout/SampleShell.jsx'
import { usarDb } from '../../store/db.js'
import {
  ANTECEDENTES_FAMILIARES,
  ANTECEDENTES_PERSONALES,
  CONTROLES_EMBARAZO,
  GESTACION,
  PROBLEMAS_ACTIVOS,
  SUCESOS_VITALES,
  ULTIMA_CONSULTA,
} from '../../data/resumenClinico.js'

// Sección con el cabezal de color de la Historia clínica (Problemas activos,
// Antecedentes, etc.).
function Seccion({ titulo, Icono, tono = 'azul', extra, centrada = false, className = '', children }) {
  const clases = [
    'ficha-seccion',
    `ficha-seccion--${tono}`,
    centrada ? 'ficha-seccion--centrada' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <section className={clases}>
      <header className="ficha-seccion__cabecera">
        <span className="ficha-seccion__titulo">
          {Icono ? <Icono size={17} strokeWidth={1.8} aria-hidden="true" /> : null}
          {titulo}
        </span>
        {extra ? <span className="ficha-seccion__extra">{extra}</span> : null}
      </header>
      <div className="ficha-seccion__cuerpo">{children}</div>
    </section>
  )
}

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
          <Seccion titulo="Problemas activos" Icono={BriefcaseMedical} tono="rojo">
            <ListaClinica items={PROBLEMAS_ACTIVOS} />
          </Seccion>

          <Seccion titulo="Antecedentes personales" Icono={FolderUser} tono="naranja">
            <ListaClinica items={ANTECEDENTES_PERSONALES} conIcono />
          </Seccion>

          <Seccion titulo="Antecedentes familiares" Icono={Users} tono="azul">
            <ListaClinica items={ANTECEDENTES_FAMILIARES} conIcono />
          </Seccion>

          <Seccion titulo="Antecedentes socioeconómicos" Icono={House} tono="verde">
            <p className="ficha-vacio">No hay datos</p>
          </Seccion>

          <Seccion titulo="Suceso vital estresante" Icono={TriangleAlert} tono="gris">
            <ListaClinica items={SUCESOS_VITALES} conIcono />
          </Seccion>

          <Seccion titulo="Mi última consulta" centrada className="ficha-seccion--ancho">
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
          </Seccion>

          <Seccion
            titulo="Gestación actual"
            Icono={Baby}
            tono="azul"
            className="ficha-seccion--ancho"
            extra={`Edad gestacional por FUM: ${GESTACION.edadGestacional}`}
          >
            <div className="ficha-gestacion">
              <div className="ficha-gestacion__cuerpo">
                <div className="ficha-datos">
                  <Dato label="Peso anterior">
                    {GESTACION.pesoAnterior} <small>Kg</small>
                  </Dato>
                  <Dato label="Talla">
                    {GESTACION.talla} <small>Cm</small>
                  </Dato>
                  <Dato label="Embarazo planeado">{GESTACION.embarazoPlaneado}</Dato>
                  <Dato label="FUM">{GESTACION.fum}</Dato>
                  <Dato label="FPP por FUM">{GESTACION.fpp}</Dato>
                  <Dato label="Edad gestacional por FUM" ancho>
                    {GESTACION.semanas} <small>semanas</small> + {GESTACION.dias}{' '}
                    <small>días</small>
                  </Dato>
                </div>

                <aside className="ficha-gestacion__nota">
                  <Info size={16} strokeWidth={2} aria-hidden="true" />
                  <p>
                    Fecha probable de parto se calcula a partir de la FUM mediante la regla de
                    Wahl
                  </p>
                  <p>“FUM + 1 año + 10 días y después se restan 3 meses”</p>
                </aside>
              </div>

              <fieldset className="ficha-confirmado">
                <legend>Confirmado por</legend>
                <div className="ficha-confirmado__contenido">
                  <span>{GESTACION.confirmadoPor}</span>
                  <strong>{GESTACION.confirmado}</strong>
                </div>
              </fieldset>
            </div>
          </Seccion>

          <Seccion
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
          </Seccion>
        </div>
      </div>
    </SampleShell>
  )
}
