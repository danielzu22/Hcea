import { useState } from 'react'
import { CampoSelect, CampoTexto } from './CamposEmbarazo.jsx'
import {
  OPCIONES_ANTIRUBEOLA,
  OPCIONES_GRUPO,
  OPCIONES_NORM_ANOR_NOSE,
  OPCIONES_PO_NE_NO,
  OPCIONES_RH,
  OPCIONES_S_N,
  OPCIONES_S_N_D,
  OPCIONES_SI_NO_NC,
} from '../../data/opcionesEmbarazo.js'

const ESTADO_INICIAL = {
  antiRubeola: '',
  antiTetanica: '',
  antiTetanica1Dosis: '',
  antiTetanica2Dosis: '',
  inmunizado: '',
  yglobulina: '',
  grupoSanguineo: '',
  rh: '',
  chagas: '',
  pap: '',
  colp: '',
  inspeccionVisual: '',
  examenMamas: '',
  examenOdontologico: '',
  feIndicados: '',
  folatosIndicados: '',
}

// Contenido del desplegable "Controles / Valoraciones".
export default function ControlesValoraciones() {
  const [datos, setDatos] = useState(ESTADO_INICIAL)

  const cambiar = (campo, valor) =>
    setDatos((previo) => ({ ...previo, [campo]: valor }))

  return (
    <div className="embarazo-formulario">
      <div className="embarazo-grupo">
        <h4 className="embarazo-grupo__titulo">Inmunizaciones</h4>
        <div className="embarazo-filas">
          <div className="embarazo-fila">
            <CampoSelect
              label="Anti-rubéola"
              campo="antiRubeola"
              opciones={OPCIONES_ANTIRUBEOLA}
              datos={datos}
              onCambiar={cambiar}
            />
            <CampoSelect
              label="Anti-tetánica"
              campo="antiTetanica"
              opciones={OPCIONES_S_N_D}
              datos={datos}
              onCambiar={cambiar}
            />
            <CampoTexto label="1ª dosis" defaultValue="0" corto numerico />
            <CampoTexto label="2ª dosis" defaultValue="0" corto numerico />
            <CampoSelect
              label="Inmunizado"
              campo="inmunizado"
              opciones={OPCIONES_SI_NO_NC}
              datos={datos}
              onCambiar={cambiar}
            />
            <CampoSelect
              label="Gammaglobulina"
              campo="yglobulina"
              opciones={OPCIONES_SI_NO_NC}
              datos={datos}
              onCambiar={cambiar}
            />
          </div>
        </div>
      </div>

      <div className="embarazo-grupo">
        <h4 className="embarazo-grupo__titulo">Controles y tamizajes</h4>
        <div className="embarazo-filas">
          <div className="embarazo-fila">
            <CampoSelect
              label="Grupo sanguíneo"
              campo="grupoSanguineo"
              opciones={OPCIONES_GRUPO}
              datos={datos}
              onCambiar={cambiar}
            />
            <CampoSelect
              label="RH"
              campo="rh"
              opciones={OPCIONES_RH}
              datos={datos}
              onCambiar={cambiar}
            />
            <CampoSelect
              label="Chagas"
              campo="chagas"
              opciones={OPCIONES_PO_NE_NO}
              datos={datos}
              onCambiar={cambiar}
            />
            <CampoSelect
              label="PAP"
              campo="pap"
              opciones={OPCIONES_NORM_ANOR_NOSE}
              datos={datos}
              onCambiar={cambiar}
            />
            <CampoSelect
              label="COLP"
              campo="colp"
              opciones={OPCIONES_NORM_ANOR_NOSE}
              datos={datos}
              onCambiar={cambiar}
            />
            <CampoSelect
              label="Inspección visual"
              campo="inspeccionVisual"
              opciones={OPCIONES_NORM_ANOR_NOSE}
              datos={datos}
              onCambiar={cambiar}
            />
            <CampoSelect
              label="Examen de mamas"
              campo="examenMamas"
              opciones={OPCIONES_S_N}
              datos={datos}
              onCambiar={cambiar}
            />
            <CampoSelect
              label="Examen odontológico"
              campo="examenOdontologico"
              opciones={OPCIONES_S_N_D}
              datos={datos}
              onCambiar={cambiar}
            />
            <CampoSelect
              label="Fe indicados"
              campo="feIndicados"
              opciones={OPCIONES_S_N}
              datos={datos}
              onCambiar={cambiar}
            />
            <CampoSelect
              label="Folatos indicados"
              campo="folatosIndicados"
              opciones={OPCIONES_S_N}
              datos={datos}
              onCambiar={cambiar}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
