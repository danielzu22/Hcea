import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Users, UserRound } from 'lucide-react'
import SampleShell from '../../components/layout/SampleShell.jsx'
import Select from '../../components/ui/Select.jsx'
import CeldaEquipo from '../../components/interdisciplinaria/CeldaEquipo.jsx'
import ModalEquipoConsulta from '../../components/interdisciplinaria/ModalEquipoConsulta.jsx'
import { actualizar, usarDb } from '../../store/db.js'
import { crearConsulta } from '../../store/interdisciplinaria.js'
import iconoCancel from '../../assets/images/cancel-25.png'
import iconoPendiente from '../../assets/images/pendiente-grid.png'

// Agenda del día: patients agendados para la jornada, con buscador y contadores.
// La columna Interdisciplinaria se lee del store: muestra el equipo cuando la
// consulta interdisciplinaria del paciente realmente tiene uno asignado.

function normalizarNombre(texto) {
  return String(texto ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

const OPCIONES_INICIO = [
  { value: '', label: '--' },
  { value: '10:22', label: '10:22' },
  { value: '11:09', label: '11:09' },
]

const FILAS = [
  { nro: '01', paciente: 'PINTOS PAULA', tipo: 'OTR', documento: '', edad: '30 AÑOS' },
  { nro: '02', paciente: 'TESTING SOFIA', tipo: 'CI', documento: '5.815.654-8', edad: '26 AÑOS' },
  { nro: '03', paciente: 'TESTING ANAHÍ', tipo: 'CI', documento: '6.199.498-1', edad: '10 AÑOS' },
  { nro: '04', paciente: 'TESTING BAIRO', tipo: 'CI', documento: '6.234.583-2', edad: '56 AÑOS' },
  { nro: '05', paciente: 'CARMONA AGUSTIN', tipo: 'CI', documento: '5.955.779-5', edad: '14 AÑOS' },
  { nro: '06', paciente: 'TESTING ALEJANDRO', tipo: 'CI', documento: '5.191.122-2', edad: '33 AÑOS' },
  { nro: '07', paciente: 'TESTING PATRICIO', tipo: 'CI', documento: '3.338.387-7', edad: '48 AÑOS' },
  { nro: '08', paciente: 'MAIDANA ALEJANDRO', tipo: 'CI', documento: '3.576.386-5', edad: '50 AÑOS' },
  { nro: '09', paciente: 'TESTING DOMINGA', tipo: 'CI', documento: '4.135.792-7', edad: '101 AÑOS' },
  { nro: '10', paciente: 'ANTUNEZ MARIA', tipo: 'CI', documento: '3.042.422-0', edad: '82 AÑOS' },
]

const STATS = [
  { id: 'pendientes', Icono: Users, label: 'Pendientes', valor: 10, tono: 'naranja' },
  { id: 'firmados', Icono: UserRound, label: 'Firmados', valor: 0, tono: 'gris' },
  { id: 'inasistencias', Icono: UserRound, label: 'Inasistencias', valor: 0, tono: 'gris' },
]

export default function AgendaDelDia() {
  const db = usarDb()
  const [paciente, setPaciente] = useState('')
  const [inicio, setInicio] = useState('')
  const [modalEquipoId, setModalEquipoId] = useState(null)

  // Consulta interdisciplinaria de cada paciente de la agenda (por nombre).
  const consultaPorPaciente = new Map()
  db.consultas.forEach((consulta) => {
    const registrado = db.pacientes.find((item) => item.id === consulta.pacienteId)
    if (!registrado) return
    consultaPorPaciente.set(normalizarNombre(registrado.nombre), consulta)
  })

  // Paciente registrado para cada fila de la agenda (para abrir su ficha).
  const pacientePorNombre = new Map()
  db.pacientes.forEach((registrado) => {
    pacientePorNombre.set(normalizarNombre(registrado.nombre), registrado)
  })

  // Deja asignar equipo a cualquier fila: si el paciente todavía no tiene
  // consulta interdisciplinaria, la crea en el momento.
  function abrirEquipo(fila, consulta) {
    if (consulta) {
      setModalEquipoId(consulta.id)
      return
    }

    const clave = normalizarNombre(fila.paciente)
    let registrado = db.pacientes.find(
      (item) => normalizarNombre(item.nombre) === clave,
    )

    if (!registrado) {
      const nuevoId = `pac-${Date.now()}`
      actualizar((estado) => ({
        ...estado,
        pacientes: [
          ...estado.pacientes,
          {
            id: nuevoId,
            nombre: fila.paciente,
            ci: fila.documento,
            edad: Number.parseInt(fila.edad, 10) || 0,
            sexo: '',
            fechaNacimiento: '',
          },
        ],
      }))
      registrado = { id: nuevoId }
    }

    const id = crearConsulta({
      pacienteId: registrado.id,
      motivo: 'Valoración interdisciplinaria',
      fechaReunion: '2026-11-30',
    })
    setModalEquipoId(id)
  }

  // Objeto vacío para mostrar el botón "Sin equipo · Asignar" cuando falta.
  const SIN_CONSULTA = { id: null, participantes: [], equipoAsignadoNombre: null }

  return (
    <SampleShell>
      <div className="content-card agenda-dia">
        <div className="agenda-dia__barra">
          <form className="agenda-dia__filtros" onSubmit={(evento) => evento.preventDefault()}>
            <label className="agenda-dia__campo">
              <span>Paciente</span>
              <input
                type="text"
                placeholder="Ej. Juan Pérez o 12345678"
                value={paciente}
                onChange={(evento) => setPaciente(evento.target.value)}
              />
            </label>

            <label className="agenda-dia__campo">
              <span>Inicio de Agenda</span>
              <Select
                ariaLabel="Inicio de Agenda"
                valor={inicio}
                opciones={OPCIONES_INICIO}
                onChange={setInicio}
              />
            </label>

            <button type="submit" className="btn btn--primary agenda-dia__buscar">
              BUSCAR
              <Search size={15} strokeWidth={2.5} aria-hidden="true" />
            </button>
          </form>

          <div className="agenda-dia__stats">
            {STATS.map(({ id, Icono, label, valor, tono }) => (
              <div key={id} className="agenda-stat">
                <div className={`agenda-stat__icono agenda-stat__icono--${tono}`}>
                  <Icono size={22} strokeWidth={1.8} aria-hidden="true" />
                  <span className="agenda-stat__badge">{valor}</span>
                </div>
                <span className="agenda-stat__label">{label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="agenda-dia__tabla-wrap">
          <table className="agenda-dia__tabla">
            <thead>
              <tr>
                <th aria-label="Acción"></th>
                <th>Inicio de Agenda</th>
                <th>Nombre y Hora</th>
                <th aria-label="Nro"></th>
                <th>Paciente</th>
                <th>Tipo</th>
                <th>Documento</th>
                <th>Edad</th>
                <th>Servicio</th>
                <th>Interdisciplinaria</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {FILAS.map((fila) => {
                const consulta = consultaPorPaciente.get(normalizarNombre(fila.paciente))
                const registrado = pacientePorNombre.get(normalizarNombre(fila.paciente))
                return (
                  <tr key={fila.nro}>
                    <td className="agenda-dia__icono">
                      <img src={iconoCancel} alt="" aria-hidden="true" />
                    </td>
                    <td>CONSULTA</td>
                    <td>11:24</td>
                    <td>{fila.nro}</td>
                    <td>
                      {registrado ? (
                        <Link
                          to={`/agenda/paciente/${registrado.id}`}
                          className="agenda-dia__paciente-link"
                          title="Ver resumen del paciente"
                        >
                          {fila.paciente}
                        </Link>
                      ) : (
                        fila.paciente
                      )}
                    </td>
                    <td>{fila.tipo}</td>
                    <td>{fila.documento}</td>
                    <td>{fila.edad}</td>
                    <td>SERVICIO DE MEDICINA GENERAL</td>
                    <td className="agenda-dia__interd">
                      <CeldaEquipo
                        consulta={consulta ?? SIN_CONSULTA}
                        nombrePaciente={fila.paciente}
                        onAbrirEquipo={() => abrirEquipo(fila, consulta)}
                      />
                    </td>
                    <td className="agenda-dia__estado">
                      <img src={iconoPendiente} alt="Pendiente" />
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {modalEquipoId ? (
        <ModalEquipoConsulta
          consultaId={modalEquipoId}
          onCerrar={() => setModalEquipoId(null)}
        />
      ) : null}
    </SampleShell>
  )
}
