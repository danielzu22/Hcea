import { useState } from 'react'
import { createPortal } from 'react-dom'
import { Check, ChevronLeft, ChevronRight, Pencil, Phone, UserRound, Users, Video } from 'lucide-react'
import Modal from '../ui/Modal.jsx'
import Icon from '../ui/Icon.jsx'
import ModalEquipoPaciente from './ModalEquipoPaciente.jsx'

// Popup "Próximas agendas": unidades asistenciales, agenda de la semana y los
// pacientes agendados. El botón "Equipo" abre, por encima, el popup de
// asignación de equipo del paciente. Todo es maquetación.

const UNIDADES = [{ id: 'hcerro', nombre: 'HOSPITAL DEL CERRO' }]

const SEMANA = [
  { dia: 'Mar.', fecha: '01/12', evento: true },
  { dia: 'Mié.', fecha: '02/12' },
  { dia: 'Juev.', fecha: '03/12' },
  { dia: 'Vier.', fecha: '04/12' },
  { dia: 'Sáb.', fecha: '05/12' },
  { dia: 'Dom.', fecha: '06/12' },
]

const MODOS = [
  { id: 'telefonica', Icono: Phone, label: 'Cons. Telefónica' },
  { id: 'videollamada', Icono: Video, label: 'Cons. Videollamada' },
  { id: 'presencial', Icono: UserRound, label: 'Cons. Presencial' },
]

const PACIENTES = [
  { nro: '01', nombre: 'PAULA PINTOS', documento: '', edad: 30, sexo: 'F' },
  { nro: '02', nombre: 'SOFÍA TESTING', documento: '5.815.654-8', edad: 26, sexo: 'F' },
  { nro: '03', nombre: 'ANAHÍ TESTING', documento: '6.199.498-1', edad: 10, sexo: 'F' },
  { nro: '04', nombre: 'BAIRO TESTING', documento: '6.234.583-2', edad: 56, sexo: 'M' },
  { nro: '05', nombre: 'AGUSTIN CARMONA', documento: '5.955.779-5', edad: 14, sexo: 'M' },
  { nro: '06', nombre: 'ALEJANDRO TESTING', documento: '5.191.122-2', edad: 33, sexo: 'M' },
  { nro: '07', nombre: 'PATRICIO TESTING', documento: '3.338.387-7', edad: 48, sexo: 'M' },
  { nro: '08', nombre: 'ALEJANDRO MAIDANA', documento: '3.576.386-5', edad: 50, sexo: 'M' },
  { nro: '09', nombre: 'DOMINGA TESTING', documento: '4.135.792-7', edad: 101, sexo: 'F' },
  { nro: '10', nombre: 'MARIAANTUNEZ', documento: '3.042.422-0', edad: 82, sexo: 'F' },
]

export default function ModalAgendaFutura({ onCerrar }) {
  const [unidad, setUnidad] = useState(null)
  const [modo, setModo] = useState('presencial')
  const [pacienteEquipo, setPacienteEquipo] = useState(null)
  const [equiposPorPaciente, setEquiposPorPaciente] = useState({})

  const pacienteActivo = PACIENTES.find((p) => p.nro === pacienteEquipo)

  return (
    <>
      <Modal abierto onCerrar={onCerrar} ariaLabel="Próximas agendas" className="modal-criterios modal-agenda">
        <div className="modal-criterios__header">
          <div className="modal-criterios__title">Próximas agendas</div>
          <button type="button" className="modal-criterios__close" aria-label="Cerrar" onClick={onCerrar}>
            <Icon nombre="Cerrar_bold" alt="Cerrar" />
          </button>
        </div>

        <div className="modal-agenda__body">
          {/* Unidades asistenciales */}
          <aside className="modal-agenda__unidades">
            <button type="button" className="modal-agenda__unidades-titulo">
              Unidades Asistenciales
            </button>

            <ul className="modal-agenda__lista-unidades">
              {UNIDADES.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className={`modal-agenda__unidad ${unidad === item.id ? 'is-active' : ''}`}
                    onClick={() => setUnidad(item.id)}
                  >
                    <span className="modal-agenda__check" aria-hidden="true">
                      <Check size={14} strokeWidth={3} />
                    </span>
                    {item.nombre}
                  </button>
                </li>
              ))}
            </ul>
          </aside>

          {/* Agenda de la semana */}
          <section className="modal-agenda__semana">
            <div className="modal-agenda__semana-barra">
              <button type="button" className="modal-agenda__esta-semana">
                ESTA SEMANA
              </button>
              <button type="button" className="modal-agenda__nav" aria-label="Semana anterior">
                <ChevronLeft size={18} strokeWidth={2.5} aria-hidden="true" />
              </button>
              <span className="modal-agenda__rango">
                Martes 1 de Diciembre - Domingo 6 de Diciembre
              </span>
              <button type="button" className="modal-agenda__nav" aria-label="Semana siguiente">
                <ChevronRight size={18} strokeWidth={2.5} aria-hidden="true" />
              </button>
            </div>

            <ul className="modal-agenda__dias">
              {SEMANA.map((dia) => (
                <li key={dia.fecha} className="modal-agenda__dia">
                  <div className="modal-agenda__dia-fecha">
                    <span>{dia.dia}</span>
                    <span>{dia.fecha}</span>
                  </div>

                  {dia.evento ? (
                    <button
                      type="button"
                      className="modal-agenda__evento"
                      onClick={() => setUnidad('hcerro')}
                    >
                      <div className="modal-agenda__evento-info">
                        <span className="modal-agenda__evento-titulo">HOSPITAL DEL CERRO</span>
                        <span className="modal-agenda__evento-sub">SERVICIO DE MEDICINA GENERAL</span>
                      </div>
                      <span className="modal-agenda__evento-hora">11:24 hs</span>
                      <div className="modal-agenda__evento-tipo">
                        <span>PACIENTES</span>
                        <span className="modal-agenda__badge">10</span>
                      </div>
                    </button>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>

          {/* Pacientes agendados */}
          <section className="modal-agenda__usuarios">
            {unidad ? (
              <>
                <div className="modal-agenda__modos">
                  {MODOS.map(({ id, Icono, label }) => (
                    <button
                      key={id}
                      type="button"
                      className={`modal-agenda__modo ${modo === id ? 'is-active' : ''}`}
                      onClick={() => setModo(id)}
                    >
                      <Icono size={15} strokeWidth={2} aria-hidden="true" />
                      {label}
                    </button>
                  ))}
                </div>

                <div className="modal-agenda__usuarios-head">
                  <span>Martes 01/12</span>
                  <span>11:24 hs</span>
                </div>

                <div className="modal-agenda__tabla-wrap">
                  <table className="modal-agenda__tabla">
                    <thead>
                      <tr>
                        <th aria-label="Editar"></th>
                        <th>Nro</th>
                        <th>Nombre</th>
                        <th>Documento</th>
                        <th>Edad</th>
                        <th>Sexo</th>
                        <th>Modo</th>
                        <th>Interdisciplinaria</th>
                      </tr>
                    </thead>
                    <tbody>
                      {PACIENTES.map((paciente) => (
                        <tr key={paciente.nro}>
                          <td className="modal-agenda__lapiz">
                            <Pencil size={14} strokeWidth={2} aria-hidden="true" />
                          </td>
                          <td>{paciente.nro}</td>
                          <td>{paciente.nombre}</td>
                          <td>{paciente.documento}</td>
                          <td>{paciente.edad}</td>
                          <td>{paciente.sexo}</td>
                          <td className="modal-agenda__modo-icono">
                            <UserRound size={16} strokeWidth={2} aria-hidden="true" />
                          </td>
                          <td>
                            <button
                              type="button"
                              className="btn btn--outline tabla-accion"
                              onClick={() => setPacienteEquipo(paciente.nro)}
                            >
                              <Users size={14} strokeWidth={2} aria-hidden="true" />
                              Equipo
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            ) : null}
          </section>
        </div>

        <div className="modal-criterios__footer">
          <span />
          <div className="modal-criterios__actions">
            <button
              type="button"
              className="modal-criterios__btn modal-criterios__btn--confirm"
              onClick={onCerrar}
            >
              Cerrar
            </button>
          </div>
        </div>
      </Modal>

      {pacienteActivo
        ? createPortal(
            <ModalEquipoPaciente
              paciente={pacienteActivo}
              equipoActual={equiposPorPaciente[pacienteActivo.nro] ?? null}
              onAsignar={(equipo) =>
                setEquiposPorPaciente((previos) => ({
                  ...previos,
                  [pacienteActivo.nro]: equipo,
                }))
              }
              onQuitar={() =>
                setEquiposPorPaciente((previos) => {
                  const copia = { ...previos }
                  delete copia[pacienteActivo.nro]
                  return copia
                })
              }
              onCerrar={() => setPacienteEquipo(null)}
            />,
            document.body,
          )
        : null}
    </>
  )
}
