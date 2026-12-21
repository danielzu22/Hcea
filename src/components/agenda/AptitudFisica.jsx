import { useState } from 'react'
import {
  CampoFecha,
  CampoSelect,
  CampoTexto,
  CampoTextarea,
} from './CamposEmbarazo.jsx'
import { OPCIONES_S_N } from '../../data/opcionesEmbarazo.js'

// Contenido del formulario "Aptitud física" (se muestra en la consulta de
// embarazo, después de Problemas / Diagnósticos).
export default function AptitudFisica({ edad = 0 }) {
  const [datos, setDatos] = useState({
    aptitudFisicaCumple: '',
    aptitudLaboralCumple: '',
  })

  const cambiar = (campo, valor) =>
    setDatos((previo) => ({ ...previo, [campo]: valor }))

  return (
    <div className="embarazo-formulario">
      <div className="embarazo-filas">
        <div className="embarazo-fila">
          <CampoSelect
            label="Aptitud física cumple"
            campo="aptitudFisicaCumple"
            opciones={OPCIONES_S_N}
            datos={datos}
            onCambiar={cambiar}
          />
          <CampoFecha label="Fecha de vencimiento" />
          <CampoSelect
            label="Aptitud laboral física cumple"
            campo="aptitudLaboralCumple"
            opciones={OPCIONES_S_N}
            datos={datos}
            onCambiar={cambiar}
          />
          <CampoTexto label="Edad" defaultValue={String(edad)} corto numerico />
        </div>
        <div className="embarazo-fila">
          <CampoTextarea label="Indicaciones" placeholder="Ingrese indicaciones..." rows={3} />
        </div>
      </div>
    </div>
  )
}
