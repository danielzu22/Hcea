import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  Baby,
  ChartLine,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  RotateCw,
  Search,
  Stethoscope,
  Trash2,
} from 'lucide-react'
import SampleShell from '../../components/layout/SampleShell.jsx'
import SeccionFicha from '../../components/agenda/SeccionFicha.jsx'
import GestacionActualForm from '../../components/agenda/GestacionActualForm.jsx'
import ControlesValoraciones from '../../components/agenda/ControlesValoraciones.jsx'
import RutinaTrimestre from '../../components/agenda/RutinaTrimestre.jsx'
import AptitudFisica from '../../components/agenda/AptitudFisica.jsx'
import Select from '../../components/ui/Select.jsx'
import { usarDb } from '../../store/db.js'
import { edadGestacionalPorFum, fumAISO } from '../../lib/embarazo.js'
import { GESTACION, PROBLEMAS_ACTIVOS } from '../../data/resumenClinico.js'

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

const OPCIONES_ETNIA = [
  { value: 'Blanca', label: 'Blanca' },
  { value: 'Afrodescendiente', label: 'Afrodescendiente' },
  { value: 'Indígena', label: 'Indígena' },
  { value: 'Otra', label: 'Otra' },
]

const OPCIONES_ESTUDIOS = [
  { value: 'Ninguno', label: 'Ninguno' },
  { value: 'Primaria', label: 'Primaria' },
  { value: 'Secundaria', label: 'Secundaria' },
  { value: 'Terciaria', label: 'Terciaria' },
  { value: 'Universitaria', label: 'Universitaria' },
]

const OPCIONES_ESTADO_CIVIL = [
  { value: 'Soltera', label: 'Soltera' },
  { value: 'Casada', label: 'Casada' },
  { value: 'Unión libre', label: 'Unión libre' },
  { value: 'Divorciada', label: 'Divorciada' },
  { value: 'Viuda', label: 'Viuda' },
]

const OPCIONES_PESO_NACIDO = [
  { value: 'n/c', label: 'n/c' },
  { value: 'Bajo peso', label: 'Bajo peso' },
  { value: 'Normal', label: 'Normal' },
  { value: 'Macrosómico', label: 'Macrosómico' },
]

const DATOS_EMBARAZO_INICIAL = {
  etnia: 'Blanca',
  alfabeta: 'Si',
  estudios: 'Secundaria',
  estadoCivil: 'Casada',
  viveSola: 'No',
  familiarTuberculosis: 'No',
  familiarDiabetes: 'Si',
  familiarHipertension: 'Si',
  familiarPreeclampsia: 'No',
  familiarEclampsia: 'No',
  personalTuberculosis: 'No',
  personalDiabetes: 'Si',
  personalGestacional: 'No',
  personalHipertension: 'No',
  personalPreeclampsia: 'No',
  personalEclampsia: 'No',
  personalCirugia: 'No',
  personalVIH: 'No',
  personalInfertilidad: 'No',
  personalCardiopatia: 'No',
  personalNefropatia: 'No',
  personalViolencia: 'No',
  gestasPrevias: 'Si',
  partoPeso: 'n/c',
  gemelares: 'No',
}

// Campo de texto / número de los formularios de embarazo.
function CampoTexto({ label, defaultValue = '', corto = false, largo = false, numerico = false }) {
  return (
    <div className="embarazo-campo">
      <span className="embarazo-campo__label">{label}</span>
      <input
        type="text"
        className={[
          'embarazo-campo__input',
          corto ? 'embarazo-campo__input--corto' : '',
          largo ? 'embarazo-campo__input--largo' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        defaultValue={defaultValue}
        aria-label={label}
        inputMode={numerico ? 'numeric' : undefined}
      />
    </div>
  )
}

// Campo con el selector de la maqueta (Select).
function CampoSelect({ label, campo, opciones, datos, onCambiar }) {
  return (
    <div className="embarazo-campo">
      <span className="embarazo-campo__label">{label}</span>
      <Select
        ariaLabel={label}
        valor={datos[campo]}
        opciones={opciones}
        onChange={(valor) => onCambiar(campo, valor)}
      />
    </div>
  )
}

// Barra desplegable de la sección de embarazo. "Fin de embarazo" tiene el
// cabezal naranja y un chevron; el resto, cabezal gris con el tilde verde.
function AcordeonEmbarazo({ titulo, tipo = 'gris', extra, abierta, onToggle, children }) {
  const esFin = tipo === 'fin'

  return (
    <section
      className={[
        'embarazo-acordeon',
        esFin ? 'embarazo-acordeon--fin' : '',
        abierta ? 'embarazo-acordeon--abierto' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <button
        type="button"
        className="embarazo-acordeon__cabecera"
        aria-expanded={abierta}
        onClick={onToggle}
      >
        <span className="embarazo-acordeon__titulo">{titulo}</span>
        {extra ? <span className="embarazo-acordeon__extra">{extra}</span> : null}
        <span className="embarazo-acordeon__chevron" aria-hidden="true">
          {abierta ? (
            <ChevronUp size={18} strokeWidth={2.2} />
          ) : (
            <ChevronDown size={18} strokeWidth={2.2} />
          )}
        </span>
      </button>

      {abierta ? <div className="embarazo-acordeon__cuerpo">{children}</div> : null}
    </section>
  )
}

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

// Pantalla "Consulta" de la Historia clínica del paciente. Al marcar "Control
// de embarazo" cambia al formulario de embarazo (menú y secciones propias).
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
  const [embarazo, setEmbarazo] = useState(false)
  const [controlSalud, setControlSalud] = useState(false)
  const [abiertas, setAbiertas] = useState({})
  const [datosEmbarazo, setDatosEmbarazo] = useState(DATOS_EMBARAZO_INICIAL)
  const [fumGestacion, setFumGestacion] = useState(() => fumAISO(GESTACION.fum))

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

  const cambiarDatoEmbarazo = (campo, valor) =>
    setDatosEmbarazo((previo) => ({ ...previo, [campo]: valor }))

  const alternarSeccion = (clave) =>
    setAbiertas((previo) => ({ ...previo, [clave]: !previo[clave] }))

  return (
    <SampleShell paciente={paciente} embarazo={embarazo}>
      <div className="consulta-ficha">
        <SeccionFicha titulo="Motivos de consulta" centrada>
          <div className="consulta-motivos">
            <div className="consulta-motivos__checks">
              <label className="consulta-check">
                <input
                  type="checkbox"
                  checked={controlSalud}
                  onChange={(evento) => {
                    setControlSalud(evento.target.checked)
                    setEmbarazo(false)
                  }}
                />
                <span>Control de salud</span>
              </label>
              <label className="consulta-check">
                <input type="checkbox" />
                <span>Patología</span>
              </label>
              {embarazo ? (
                <label className="consulta-check">
                  <input
                    type="checkbox"
                    checked={embarazo}
                    onChange={(evento) => {
                      const activo = evento.target.checked
                      setEmbarazo(activo)
                      if (activo) setControlSalud(false)
                    }}
                  />
                  <span>Control de embarazo</span>
                </label>
              ) : null}
            </div>

            {controlSalud && !embarazo ? (
              <label className="consulta-embarazo-aviso">
                <span className="consulta-embarazo-aviso__icono" aria-hidden="true">
                  <Baby size={42} strokeWidth={1.7} />
                </span>
                <span
                  className={`consulta-embarazo-aviso__check ${
                    embarazo ? 'consulta-embarazo-aviso__check--activo' : ''
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={embarazo}
                    onChange={(evento) => {
                      const activo = evento.target.checked
                      setEmbarazo(activo)
                      if (activo) setControlSalud(false)
                    }}
                    aria-label="¿La consulta corresponde a un control de embarazo?"
                  />
                  <Check size={15} strokeWidth={3} aria-hidden="true" />
                </span>
                <span className="consulta-embarazo-aviso__texto">
                  ¿La consulta corresponde a un control de embarazo?
                </span>
                <span className="consulta-embarazo-aviso__badge">Importante</span>
              </label>
            ) : null}

            <input
              type="text"
              className="consulta-motivos__input"
              placeholder="Ingrese motivo de consulta"
              aria-label="Ingrese motivo de consulta"
            />
          </div>
        </SeccionFicha>

        {embarazo ? (
          <>
            <AcordeonEmbarazo
              titulo="Fin de embarazo"
              tipo="fin"
              abierta={Boolean(abiertas.fin)}
              onToggle={() => alternarSeccion('fin')}
            >
              <div className="embarazo-fila">
                <div className="embarazo-campo">
                  <span className="embarazo-campo__label">Fecha de fin de embarazo</span>
                  <input
                    type="date"
                    className="embarazo-campo__fecha"
                    aria-label="Fecha de fin de embarazo"
                  />
                </div>
              </div>
            </AcordeonEmbarazo>

            <AcordeonEmbarazo
              titulo="Datos personales"
              abierta={Boolean(abiertas.datos)}
              onToggle={() => alternarSeccion('datos')}
            >
              <div className="embarazo-filas">
                <div className="embarazo-fila">
                  <CampoSelect
                    label="Etnia"
                    campo="etnia"
                    opciones={OPCIONES_ETNIA}
                    datos={datosEmbarazo}
                    onCambiar={cambiarDatoEmbarazo}
                  />
                  <CampoSelect
                    label="Alfabeta"
                    campo="alfabeta"
                    opciones={OPCIONES_SI_NO}
                    datos={datosEmbarazo}
                    onCambiar={cambiarDatoEmbarazo}
                  />
                  <CampoSelect
                    label="Estudios"
                    campo="estudios"
                    opciones={OPCIONES_ESTUDIOS}
                    datos={datosEmbarazo}
                    onCambiar={cambiarDatoEmbarazo}
                  />
                  <CampoTexto
                    label="Años en el mayor nivel"
                    defaultValue="6"
                    corto
                    numerico
                  />
                </div>
                <div className="embarazo-fila">
                  <CampoSelect
                    label="Estado civil"
                    campo="estadoCivil"
                    opciones={OPCIONES_ESTADO_CIVIL}
                    datos={datosEmbarazo}
                    onCambiar={cambiarDatoEmbarazo}
                  />
                  <CampoSelect
                    label="Vive sola"
                    campo="viveSola"
                    opciones={OPCIONES_SI_NO}
                    datos={datosEmbarazo}
                    onCambiar={cambiarDatoEmbarazo}
                  />
                </div>
              </div>
            </AcordeonEmbarazo>

            <AcordeonEmbarazo
              titulo="Antecedentes familiares"
              abierta={Boolean(abiertas.familiares)}
              onToggle={() => alternarSeccion('familiares')}
            >
              <div className="embarazo-fila">
                <CampoSelect
                  label="Tuberculosis"
                  campo="familiarTuberculosis"
                  opciones={OPCIONES_SI_NO}
                  datos={datosEmbarazo}
                  onCambiar={cambiarDatoEmbarazo}
                />
                <CampoSelect
                  label="Diabetes"
                  campo="familiarDiabetes"
                  opciones={OPCIONES_SI_NO}
                  datos={datosEmbarazo}
                  onCambiar={cambiarDatoEmbarazo}
                />
                <CampoSelect
                  label="Hipertensión"
                  campo="familiarHipertension"
                  opciones={OPCIONES_SI_NO}
                  datos={datosEmbarazo}
                  onCambiar={cambiarDatoEmbarazo}
                />
                <CampoSelect
                  label="Preeclampsia"
                  campo="familiarPreeclampsia"
                  opciones={OPCIONES_SI_NO}
                  datos={datosEmbarazo}
                  onCambiar={cambiarDatoEmbarazo}
                />
                <CampoSelect
                  label="Eclampsia"
                  campo="familiarEclampsia"
                  opciones={OPCIONES_SI_NO}
                  datos={datosEmbarazo}
                  onCambiar={cambiarDatoEmbarazo}
                />
                <CampoTexto label="Otra condición médica grave" largo />
              </div>
            </AcordeonEmbarazo>

            <AcordeonEmbarazo
              titulo="Antecedentes personales"
              abierta={Boolean(abiertas.personales)}
              onToggle={() => alternarSeccion('personales')}
            >
              <div className="embarazo-filas">
                <div className="embarazo-fila">
                  <CampoSelect
                    label="Tuberculosis"
                    campo="personalTuberculosis"
                    opciones={OPCIONES_SI_NO}
                    datos={datosEmbarazo}
                    onCambiar={cambiarDatoEmbarazo}
                  />
                  <CampoSelect
                    label="Diabetes"
                    campo="personalDiabetes"
                    opciones={OPCIONES_SI_NO}
                    datos={datosEmbarazo}
                    onCambiar={cambiarDatoEmbarazo}
                  />
                  <CampoSelect
                    label="Gestacional"
                    campo="personalGestacional"
                    opciones={OPCIONES_SI_NO}
                    datos={datosEmbarazo}
                    onCambiar={cambiarDatoEmbarazo}
                  />
                  <CampoSelect
                    label="Hipertensión"
                    campo="personalHipertension"
                    opciones={OPCIONES_SI_NO}
                    datos={datosEmbarazo}
                    onCambiar={cambiarDatoEmbarazo}
                  />
                  <CampoSelect
                    label="Preeclampsia"
                    campo="personalPreeclampsia"
                    opciones={OPCIONES_SI_NO}
                    datos={datosEmbarazo}
                    onCambiar={cambiarDatoEmbarazo}
                  />
                  <CampoSelect
                    label="Eclampsia"
                    campo="personalEclampsia"
                    opciones={OPCIONES_SI_NO}
                    datos={datosEmbarazo}
                    onCambiar={cambiarDatoEmbarazo}
                  />
                </div>
                <div className="embarazo-fila">
                  <CampoSelect
                    label="Cirugía Genito-Urinaria"
                    campo="personalCirugia"
                    opciones={OPCIONES_SI_NO}
                    datos={datosEmbarazo}
                    onCambiar={cambiarDatoEmbarazo}
                  />
                  <CampoSelect
                    label="VIH"
                    campo="personalVIH"
                    opciones={OPCIONES_SI_NO}
                    datos={datosEmbarazo}
                    onCambiar={cambiarDatoEmbarazo}
                  />
                  <CampoSelect
                    label="Infertilidad"
                    campo="personalInfertilidad"
                    opciones={OPCIONES_SI_NO}
                    datos={datosEmbarazo}
                    onCambiar={cambiarDatoEmbarazo}
                  />
                  <CampoSelect
                    label="Cardiopatía"
                    campo="personalCardiopatia"
                    opciones={OPCIONES_SI_NO}
                    datos={datosEmbarazo}
                    onCambiar={cambiarDatoEmbarazo}
                  />
                  <CampoSelect
                    label="Nefropatía"
                    campo="personalNefropatia"
                    opciones={OPCIONES_SI_NO}
                    datos={datosEmbarazo}
                    onCambiar={cambiarDatoEmbarazo}
                  />
                  <CampoSelect
                    label="Violencia doméstica"
                    campo="personalViolencia"
                    opciones={OPCIONES_SI_NO}
                    datos={datosEmbarazo}
                    onCambiar={cambiarDatoEmbarazo}
                  />
                </div>
                <div className="embarazo-fila">
                  <CampoTexto label="Otra condición médica grave" largo />
                </div>
              </div>
            </AcordeonEmbarazo>

            <AcordeonEmbarazo
              titulo="Antecedentes obstétricos"
              abierta={Boolean(abiertas.obstetricos)}
              onToggle={() => alternarSeccion('obstetricos')}
            >
              <div className="embarazo-filas">
                <div className="embarazo-fila">
                  <CampoSelect
                    label="¿Tiene gestas previas?"
                    campo="gestasPrevias"
                    opciones={OPCIONES_SI_NO}
                    datos={datosEmbarazo}
                    onCambiar={cambiarDatoEmbarazo}
                  />
                </div>
                <div className="embarazo-fila">
                  <CampoTexto label="N° Gestas Previas" defaultValue="0" corto numerico />
                  <CampoTexto label="Partos Vaginales" defaultValue="1" corto numerico />
                  <CampoTexto label="Cesáreas" defaultValue="0" corto numerico />
                  <CampoTexto label="Abortos" defaultValue="0" corto numerico />
                </div>
                <div className="embarazo-fila">
                  <CampoTexto label="Embarazo Ectópico" defaultValue="0" corto numerico />
                  <CampoTexto label="Nacidos Vivos" defaultValue="0" corto numerico />
                  <CampoTexto label="Óbitos" defaultValue="0" corto numerico />
                  <CampoTexto label="Viven" defaultValue="1" corto numerico />
                </div>
                <div className="embarazo-fila">
                  <CampoTexto label="Muertos 1er semana" defaultValue="0" corto numerico />
                  <CampoTexto
                    label="Muertos después 1er semana"
                    defaultValue="0"
                    corto
                    numerico
                  />
                </div>
                <div className="embarazo-fila">
                  <CampoSelect
                    label="Parto Previo - Peso Recién Nacido"
                    campo="partoPeso"
                    opciones={OPCIONES_PESO_NACIDO}
                    datos={datosEmbarazo}
                    onCambiar={cambiarDatoEmbarazo}
                  />
                  <CampoSelect
                    label="Antecedentes Gemelares"
                    campo="gemelares"
                    opciones={OPCIONES_SI_NO}
                    datos={datosEmbarazo}
                    onCambiar={cambiarDatoEmbarazo}
                  />
                  <div className="embarazo-campo">
                    <span className="embarazo-campo__label">Fin de Embarazo Anterior</span>
                    <input
                      type="date"
                      className="embarazo-campo__fecha"
                      defaultValue="2025-11-13"
                      aria-label="Fin de Embarazo Anterior"
                    />
                  </div>
                </div>
              </div>
            </AcordeonEmbarazo>

            <AcordeonEmbarazo
              titulo="Gestación actual"
              extra={`Edad gestacional por FUM: ${edadGestacionalPorFum(fumGestacion).texto}`}
              abierta={Boolean(abiertas.gestacion)}
              onToggle={() => alternarSeccion('gestacion')}
            >
              <GestacionActualForm
                fum={fumGestacion}
                onCambiarFum={setFumGestacion}
              />
            </AcordeonEmbarazo>

            <AcordeonEmbarazo
              titulo="Controles / Valoraciones"
              abierta={Boolean(abiertas.controles)}
              onToggle={() => alternarSeccion('controles')}
            >
              <ControlesValoraciones />
            </AcordeonEmbarazo>

            <AcordeonEmbarazo
              titulo="Rutina primer trimestre (hasta 14 semanas)"
              abierta={Boolean(abiertas.rutina1)}
              onToggle={() => alternarSeccion('rutina1')}
            >
              <RutinaTrimestre trimestre="primero" />
            </AcordeonEmbarazo>

            <AcordeonEmbarazo
              titulo="Rutina segundo trimestre (entre 15 y 27 semanas)"
              abierta={Boolean(abiertas.rutina2)}
              onToggle={() => alternarSeccion('rutina2')}
            >
              <RutinaTrimestre trimestre="segundo" />
            </AcordeonEmbarazo>

            <AcordeonEmbarazo
              titulo="Rutina tercer trimestre (28 semanas y más)"
              abierta={Boolean(abiertas.rutina3)}
              onToggle={() => alternarSeccion('rutina3')}
            >
              <RutinaTrimestre trimestre="tercero" />
            </AcordeonEmbarazo>
          </>
        ) : null}

        <SeccionFicha titulo="Consulta actual e indicaciones" centrada>
          <textarea
            className="consulta-textarea"
            rows={5}
            placeholder="Ingrese aclaraciones sobre consulta actual..."
            aria-label="Consulta actual e indicaciones"
          />
        </SeccionFicha>

        {!embarazo ? (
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
        ) : null}

        <SeccionFicha
          titulo={embarazo ? 'Examen físico' : 'Examen físico y valoraciones'}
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
              placeholder={
                embarazo
                  ? 'Ingrese aquí signos de alarma, exámenes y tratamientos...'
                  : 'Ingrese sus observaciones...'
              }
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

              <ul className="consulta-diagnostico-lista">
                <li className="consulta-diagnostico">
                  <span className="consulta-diagnostico__nombre">DIABETES TIPO1</span>
                  <span className="consulta-diagnostico__tipo">Presuntivo</span>
                  <span className="consulta-diagnostico__fecha">21/12/26</span>
                </li>
              </ul>
            </div>
          </div>
        </SeccionFicha>

        {embarazo ? (
          <SeccionFicha titulo="Aptitud física" centrada>
            <AptitudFisica edad={paciente.edad} />
          </SeccionFicha>
        ) : null}

        <p className="consulta-ficha__ayuda">
          Mesa de ayuda | Tel.: 2705 3912 - email: mesadeayuda@asse.com.uy
        </p>
      </div>
    </SampleShell>
  )
}
