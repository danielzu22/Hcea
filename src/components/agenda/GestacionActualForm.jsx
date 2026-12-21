import { useState } from 'react'
import { Info } from 'lucide-react'
import Select from '../ui/Select.jsx'
import { GESTACION } from '../../data/resumenClinico.js'
import {
  edadGestacionalPorFum,
  fppPorFum,
} from '../../lib/embarazo.js'
import {
  CampoSelect,
  CampoTexto,
  CampoValor,
} from './CamposEmbarazo.jsx'
import { OPCIONES_S_N } from '../../data/opcionesEmbarazo.js'

// Formulario de "Gestación actual" de la pantalla de Consulta.
export default function GestacionActualForm({ fum, onCambiarFum }) {
  const [datos, setDatos] = useState({
    embarazoPlaneado: GESTACION.embarazoPlaneado === 'Sí' ? 'S' : 'N',
    confirmado: GESTACION.confirmado === 'No' ? 'N' : 'S',
  })

  const cambiar = (campo, valor) =>
    setDatos((previo) => ({ ...previo, [campo]: valor }))

  const edad = edadGestacionalPorFum(fum)
  const fpp = fppPorFum(fum)

  return (
    <div className="gestacion-form">
      <div className="ficha-gestacion__cuerpo">
        <div className="gestacion-form__campos">
          <div className="gestacion-form__fila">
            <CampoTexto
              label="Peso anterior"
              defaultValue={GESTACION.pesoAnterior}
              unidad="Kg"
            />
            <CampoTexto
              label="Talla"
              defaultValue={GESTACION.talla}
              unidad="Cm"
            />
          </div>

          <div className="gestacion-form__fila">
            <CampoSelect
              label="Embarazo planeado"
              campo="embarazoPlaneado"
              opciones={OPCIONES_S_N}
              datos={datos}
              onCambiar={cambiar}
            />
          </div>

          <div className="gestacion-form__fila">
            <div className="embarazo-campo">
              <span className="embarazo-campo__label">FUM</span>
              <input
                type="date"
                className="embarazo-campo__fecha"
                value={fum}
                onChange={(evento) => onCambiarFum(evento.target.value)}
                aria-label="FUM"
              />
            </div>
            <CampoValor label="FPP por FUM">{fpp}</CampoValor>
          </div>

          <div className="gestacion-form__fila">
            <CampoValor label="Edad gestacional por FUM">
              {edad.texto}
            </CampoValor>
          </div>
        </div>

        <aside className="ficha-gestacion__nota">
          <Info size={16} strokeWidth={2} aria-hidden="true" />
          <p>
            Fecha probable de parto se calcula a partir de la FUM mediante la regla de Wahl
          </p>
          <p>“FUM + 1 año + 10 días y después se restan 3 meses”</p>
        </aside>
      </div>

      <fieldset className="ficha-confirmado gestacion-form__confirmado">
        <legend>Confirmado por</legend>
        <div className="ficha-confirmado__contenido">
          <span>{GESTACION.confirmadoPor}</span>
          <Select
            ariaLabel="Confirmado por"
            valor={datos.confirmado}
            opciones={OPCIONES_S_N}
            onChange={(valor) => cambiar('confirmado', valor)}
          />
        </div>
      </fieldset>
    </div>
  )
}
