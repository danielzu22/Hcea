import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ChartLine,
  ChevronRight,
  RotateCw,
  Search,
  Stethoscope,
  Trash2,
} from 'lucide-react'
import SampleShell from '../../components/layout/SampleShell.jsx'
import SeccionFicha from '../../components/agenda/SeccionFicha.jsx'
import Select from '../../components/ui/Select.jsx'
import { usarDb } from '../../store/db.js'
import { PROBLEMAS_ACTIVOS } from '../../data/resumenClinico.js'

const OPCIONES_VIGENCIA = [
  { value: 'Vigente', label: 'Vigente' },
  { value: '--', label: '--' },
]

const OPCIONES_CONTROL = [
  { value: '--', label: '--' },
  { value: 'Vigente', label: 'Vigente' },
]

const OPCIONES_SI_NO = [
  { value: 'Si', label: 'Sí' },
  { value: 'No', label: 'No' },
]

function Medida({ label, valor = '0,00', unidad, par = false }) {
  return (
    <div className="consulta-medida">
      <span className="consulta-medida__label">{label}</span>

      {par ? (
        <span className="consulta-medida__par">
          <input type="text" defaultValue="0" aria-label={`${label} sistólica`} />
          <span aria-hidden="true">/</span>
          <input type="text" defaultValue="0" aria-label={`${label} diastólica`} />
        </span>
      ) : (
        <input type="text" defaultValue={valor} aria-label={label} />
      )}

      {unidad ? <span className="consulta-medida__unidad">{unidad}</span> : null}

      <button
        type="button"
        className="consulta-medida__grafico"
        title="Ver evolución"
        aria-label={`Ver evolución de ${label}`}
      >
        <ChartLine size={14} strokeWidth={2} aria-hidden="true" />
      </button>
    </div>
  )
}

// Pantalla "Consulta" de la Historia clínica del paciente: se abre desde el
// menú del paciente (y desde el item Consulta).
export default function ConsultaPaciente() {
  const { id } = useParams()
  const db = usarDb()
  const paciente = db.pacientes.find((item) => item.id === id)

  const [controles, setControles] = useState({
    pap: 'Vigente',
    mamografia: 'Vigente',
    creatinina: '--',
    hpv: '--',
    pesquisa: 'Si',
  })

  if (!paciente) {
    return (
      <SampleShell>
        <div className="content-card">
          <div className="empty-state">
            <div className="empty-state__title">No encontramos ese paciente</div>
            <div className="empty-state__hint">
              Puede que se haya eliminado desde otra pestaña del navegador.
            </div>
            <Link to="/agenda" className="btn btn--outline" style={{ marginTop: '1.6rem' }}>
              Volver a la Agenda del día
            </Link>
          </div>
        </div>
      </SampleShell>
    )
  }

  const cambiarControl = (campo) => (valor) =>
    setControles((previo) => ({ ...previo, [campo]: valor }))

  return (
    <SampleShell paciente={paciente}>
      <div className="consulta-paciente">
        <SeccionFicha titulo="Motivos de consulta" centrada>
          <div className="consulta-motivos">
            <div className="consulta-motivos__checks">
              <label className="consulta-check">
                <input type="checkbox" />
                <span>Control de salud</span>
              </label>
              <label className="consulta-check">
                <input type="checkbox" />
                <span>Patología</span>
              </label>
              <label className="consulta-check">
                <input type="checkbox" />
                <span>Control de embarazo</span>
              </label>
            </div>
            <input
              type="text"
              className="consulta-motivos__input"
              placeholder="Ingrese motivo de consulta"
              aria-label="Ingrese motivo de consulta"
            />
          </div>
        </SeccionFicha>

        <SeccionFicha titulo="Consulta actual e indicaciones" centrada>
          <textarea
            className="consulta-textarea"
            rows={5}
            placeholder="Ingrese aclaraciones sobre consulta actual..."
            aria-label="Consulta actual e indicaciones"
          />
        </SeccionFicha>

        <SeccionFicha titulo="Otros controles" centrada>
          <div className="consulta-controles">
            <div className="consulta-campo">
              <span className="consulta-campo__label">PAP</span>
              <Select
                ariaLabel="PAP"
                valor={controles.pap}
                opciones={OPCIONES_VIGENCIA}
                onChange={cambiarControl('pap')}
              />
            </div>
            <div className="consulta-campo">
              <span className="consulta-campo__label">Realizado</span>
              <input
                type="date"
                className="consulta-fecha"
                defaultValue="2028-07-28"
                aria-label="PAP realizado"
              />
            </div>

            <div className="consulta-campo">
              <span className="consulta-campo__label">Mamografía</span>
              <Select
                ariaLabel="Mamografía"
                valor={controles.mamografia}
                opciones={OPCIONES_VIGENCIA}
                onChange={cambiarControl('mamografia')}
              />
            </div>
            <div className="consulta-campo">
              <span className="consulta-campo__label">Realizada</span>
              <input
                type="date"
                className="consulta-fecha"
                defaultValue="2028-07-29"
                aria-label="Mamografía realizada"
              />
            </div>

            <div className="consulta-campo">
              <span className="consulta-campo__label">Creatinina</span>
              <Select
                ariaLabel="Creatinina"
                valor={controles.creatinina}
                opciones={OPCIONES_CONTROL}
                onChange={cambiarControl('creatinina')}
              />
            </div>

            <div className="consulta-campo">
              <span className="consulta-campo__label">HPV</span>
              <Select
                ariaLabel="HPV"
                valor={controles.hpv}
                opciones={OPCIONES_CONTROL}
                onChange={cambiarControl('hpv')}
              />
            </div>

            <fieldset className="consulta-pesquisa">
              <legend>Pesquisa Violencia Doméstica</legend>
              <div className="consulta-pesquisa__fila">
                <div className="consulta-campo">
                  <span className="consulta-campo__label">Realizada</span>
                  <Select
                    ariaLabel="Pesquisa realizada"
                    valor={controles.pesquisa}
                    opciones={OPCIONES_SI_NO}
                    onChange={cambiarControl('pesquisa')}
                  />
                </div>
                <input
                  type="text"
                  className="consulta-pesquisa__input"
                  aria-label="Detalle de la pesquisa"
                />
              </div>
            </fieldset>
          </div>
        </SeccionFicha>

        <SeccionFicha
          titulo="Examen físico y valoraciones"
          centrada
          accion={
            <button type="button" className="ficha-seccion__accion">
              <RotateCw size={14} strokeWidth={2} aria-hidden="true" />
              Recargar valoración
            </button>
          }
        >
          <div className="consulta-examen">
            <div className="consulta-examen__medidas">
              <Medida label="Peso" valor="0,00" unidad="Kg" />
              <Medida label="Talla" valor="160,00" unidad="Cm" />
              <Medida label="IMC" valor="0,00" />
              <Medida label="T.Ax." valor="0,00" unidad="°C" />
              <Medida label="F.R." valor="0,00" unidad="resp/min" />
              <Medida label="P.A." par />
              <Medida label="F.C." valor="0" unidad="lat/min" />
              <Medida label="G.C." valor="0" unidad="mg/dl" />
              <Medida label="S.O2" valor="0" unidad="%" />
            </div>

            <textarea
              className="consulta-examen__obs"
              rows={5}
              placeholder="Ingrese sus observaciones..."
              aria-label="Observaciones del examen físico"
            />
          </div>
        </SeccionFicha>

        <SeccionFicha titulo="Problemas / Diagnósticos" centrada>
          <div className="consulta-problemas">
            <div className="consulta-panel">
              <header className="consulta-panel__cabecera">
                <span className="consulta-panel__titulo">Problemas activos</span>
                <button type="button" className="consulta-panel__historico">
                  <Stethoscope size={16} strokeWidth={1.8} aria-hidden="true" />
                  Histórico
                </button>
              </header>
              <ul className="consulta-panel__lista">
                {PROBLEMAS_ACTIVOS.map((problema, indice) => (
                  <li key={`${problema}-${indice}`} className="consulta-problema">
                    <Trash2
                      size={16}
                      strokeWidth={1.8}
                      className="consulta-problema__borrar"
                      aria-hidden="true"
                    />
                    <span>{problema}</span>
                    <button
                      type="button"
                      className="consulta-problema__ir"
                      aria-label={`Ver ${problema}`}
                    >
                      <ChevronRight size={14} strokeWidth={2} aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="consulta-panel consulta-panel--diagnostico">
              <header className="consulta-panel__cabecera">
                <span className="consulta-panel__titulo">
                  Problemas/Diagnósticos de Consulta
                </span>
                <div className="consulta-panel__buscar">
                  <input
                    type="text"
                    placeholder="Ingrese nuevo diagnóstico..."
                    aria-label="Ingrese nuevo diagnóstico"
                  />
                  <button type="button" aria-label="Buscar diagnóstico">
                    <Search size={16} strokeWidth={2} aria-hidden="true" />
                  </button>
                </div>
              </header>
            </div>
          </div>
        </SeccionFicha>

        <p className="consulta-paciente__ayuda">
          Mesa de ayuda | Tel.: 2705 3912 - email: mesadeayuda@asse.com.uy
        </p>
      </div>
    </SampleShell>
  )
}
