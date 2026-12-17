import { Link, useLocation } from 'react-router-dom'
import Icon from '../ui/Icon.jsx'

// Menú vertical del paciente: se muestra en la ficha / Historia clínica en
// lugar del menú general de la aplicación. En el control de embarazo, el ítem
// "Consulta" se reemplaza por "Embarazo".
const SECCIONES = [
  { texto: 'Resumen del paciente', icono: 'Resumen del paciente', subruta: '' },
  { texto: 'Consulta', icono: 'Consulta', subruta: '/consulta' },
  { texto: 'Procedimientos', icono: 'Procedimientos' },
  { texto: 'Embarazo', icono: 'Embarazo', subruta: '/consulta' },
  { texto: 'Prescripciones', icono: 'Prescripciones' },
  { texto: 'Historia clínica', icono: 'Historia Clínica' },
  { texto: 'Firmar', icono: 'Firmar', firmar: true },
]

export default function PatientMenu({ paciente, embarazo = false }) {
  const { pathname } = useLocation()
  const base = `/agenda/paciente/${paciente.id}`

  const secciones = SECCIONES.filter((seccion) => {
    if (seccion.texto === 'Consulta') return !embarazo
    if (seccion.texto === 'Embarazo') return embarazo
    return true
  })

  return (
    <aside className="vertical-menu vertical-menu--paciente">
      <nav className="vertical-menu__nav" aria-label="Secciones del paciente">
        {secciones.map(({ texto, icono, subruta, firmar }) => {
          const ruta = subruta === undefined ? null : `${base}${subruta}`
          const activo = ruta !== null && pathname === ruta
          const clase = [
            'vertical-menu__link',
            activo ? 'vertical-menu__link--active' : '',
            firmar ? 'vertical-menu__link--firmar' : '',
          ]
            .filter(Boolean)
            .join(' ')

          const contenido = (
            <>
              <Icon nombre={icono} alt="" className="vertical-menu__icon" />
              <span>{texto}</span>
            </>
          )

          if (ruta) {
            return (
              <Link
                key={texto}
                to={ruta}
                className={clase}
                aria-current={activo ? 'page' : undefined}
              >
                {contenido}
              </Link>
            )
          }

          return (
            <a
              key={texto}
              href="#/"
              className={clase}
              onClick={(evento) => evento.preventDefault()}
            >
              {contenido}
            </a>
          )
        })}
      </nav>
    </aside>
  )
}
