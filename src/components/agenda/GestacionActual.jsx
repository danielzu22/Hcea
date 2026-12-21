import { Info } from 'lucide-react'
import { GESTACION } from '../../data/resumenClinico.js'
import { edadGestacionalPorFum, fppPorFum } from '../../lib/embarazo.js'

function Dato({ label, ancho = false, children }) {
  return (
    <div className={`ficha-dato ${ancho ? 'ficha-dato--ancho' : ''}`}>
      <span className="ficha-dato__label">{label}</span>
      <span className="ficha-dato__valor">{children}</span>
    </div>
  )
}

// Contenido de "Gestación actual" que se muestra en el Resumen del paciente.
export default function GestacionActual() {
  const edad = edadGestacionalPorFum(GESTACION.fum)
  const fpp = fppPorFum(GESTACION.fum)

  return (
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
          <Dato label="FPP por FUM">{fpp}</Dato>
          <Dato label="Edad gestacional por FUM" ancho>
            {edad.semanas} <small>semanas</small> + {edad.dias}{' '}
            <small>días</small>
          </Dato>
        </div>

        <aside className="ficha-gestacion__nota">
          <Info size={16} strokeWidth={2} aria-hidden="true" />
          <p>
            Fecha probable de parto se calcula a partir de la FUM mediante la regla de Wahl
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
  )
}
