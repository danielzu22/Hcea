import { useState } from 'react'
import { CampoSelect, CampoTexto } from './CamposEmbarazo.jsx'
import {
  OPCIONES_COOMBS,
  OPCIONES_GRUPO,
  OPCIONES_NORM_ANOR_NOSE,
  OPCIONES_PO_NE_NO,
  OPCIONES_REACTIVO,
  OPCIONES_RH,
  OPCIONES_S_N,
  OPCIONES_S_N_D,
  OPCIONES_SI_NO_NC,
} from '../../data/opcionesEmbarazo.js'

const ESTADO_INICIAL = {
  fumadoraActiva: '',
  fumadoraPasiva: '',
  alcohol: '',
  drogas: '',
  violenciaDomestica: '',
  hemograma: '',
  glicemiaEnAyuna: '',
  testCoombs: '',
  urocultivo: '',
  examenOrina: '',
  igg: '',
  igm: '',
  vihSolicitada: '',
  vihResultado: '',
  tratamiento: '',
  sifilisNoTreponemica: '',
  sifilisTreponemica: '',
  sifilisTratamiento: '',
  sifilisTratamientoPareja: '',
  grupoSanguineo: '',
  rh: '',
  estreptococo: '',
  preparacionParto: '',
  consejeriaLactancia: '',
}

// Contenido de los desplegables "Rutina primer / segundo / tercer trimestre".
// Los campos son los de la Historia clínica de embarazo.
export default function RutinaTrimestre({ trimestre = 'primero' }) {
  const [datos, setDatos] = useState(ESTADO_INICIAL)

  const cambiar = (campo, valor) =>
    setDatos((previo) => ({ ...previo, [campo]: valor }))

  const esPrimero = trimestre === 'primero'
  const esTercero = trimestre === 'tercero'

  return (
    <div className="embarazo-formulario">
      <div className="embarazo-grupo">
        <h4 className="embarazo-grupo__titulo">Estilos de vida</h4>
        <div className="embarazo-fila">
          <CampoSelect
            label="Fumadora activa"
            campo="fumadoraActiva"
            opciones={OPCIONES_S_N}
            datos={datos}
            onCambiar={cambiar}
          />
          <CampoSelect
            label="Fumadora pasiva"
            campo="fumadoraPasiva"
            opciones={OPCIONES_S_N}
            datos={datos}
            onCambiar={cambiar}
          />
          <CampoSelect
            label="Alcohol"
            campo="alcohol"
            opciones={OPCIONES_S_N}
            datos={datos}
            onCambiar={cambiar}
          />
          <CampoSelect
            label="Drogas"
            campo="drogas"
            opciones={OPCIONES_S_N}
            datos={datos}
            onCambiar={cambiar}
          />
          <CampoSelect
            label="Violencia doméstica"
            campo="violenciaDomestica"
            opciones={OPCIONES_S_N}
            datos={datos}
            onCambiar={cambiar}
          />
        </div>
      </div>

      <div className="embarazo-grupo">
        <h4 className="embarazo-grupo__titulo">Laboratorio</h4>
        <div className="embarazo-filas">
          <div className="embarazo-fila">
            <CampoSelect
              label="Hemograma"
              campo="hemograma"
              opciones={OPCIONES_S_N_D}
              datos={datos}
              onCambiar={cambiar}
            />
            <CampoTexto label="Hemoglobina" defaultValue="0" corto numerico />
            <CampoSelect
              label="Glicemia en ayuna"
              campo="glicemiaEnAyuna"
              opciones={OPCIONES_S_N_D}
              datos={datos}
              onCambiar={cambiar}
            />
            <CampoTexto label="Valor glicemia" defaultValue="0" corto numerico />
            <CampoSelect
              label="Test de Coombs"
              campo="testCoombs"
              opciones={OPCIONES_COOMBS}
              datos={datos}
              onCambiar={cambiar}
            />
          </div>

          <div className="embarazo-fila">
            <CampoSelect
              label="Urocultivo"
              campo="urocultivo"
              opciones={OPCIONES_NORM_ANOR_NOSE}
              datos={datos}
              onCambiar={cambiar}
            />
            <CampoSelect
              label="Examen de orina"
              campo="examenOrina"
              opciones={OPCIONES_NORM_ANOR_NOSE}
              datos={datos}
              onCambiar={cambiar}
            />
            <CampoSelect
              label="IgG"
              campo="igg"
              opciones={OPCIONES_PO_NE_NO}
              datos={datos}
              onCambiar={cambiar}
            />
            {esPrimero ? (
              <CampoSelect
                label="IgM"
                campo="igm"
                opciones={OPCIONES_PO_NE_NO}
                datos={datos}
                onCambiar={cambiar}
              />
            ) : null}
          </div>

          <div className="embarazo-fila">
            <CampoSelect
              label="VIH prueba solicitada"
              campo="vihSolicitada"
              opciones={OPCIONES_SI_NO_NC}
              datos={datos}
              onCambiar={cambiar}
            />
            <CampoSelect
              label="VIH prueba resultado"
              campo="vihResultado"
              opciones={OPCIONES_PO_NE_NO}
              datos={datos}
              onCambiar={cambiar}
            />
            <CampoSelect
              label="Tratamiento"
              campo="tratamiento"
              opciones={OPCIONES_SI_NO_NC}
              datos={datos}
              onCambiar={cambiar}
            />
            <CampoSelect
              label="Sífilis no treponémica"
              campo="sifilisNoTreponemica"
              opciones={OPCIONES_REACTIVO}
              datos={datos}
              onCambiar={cambiar}
            />
            <CampoSelect
              label="Sífilis treponémica"
              campo="sifilisTreponemica"
              opciones={OPCIONES_REACTIVO}
              datos={datos}
              onCambiar={cambiar}
            />
            <CampoSelect
              label="Tratamiento sífilis"
              campo="sifilisTratamiento"
              opciones={OPCIONES_SI_NO_NC}
              datos={datos}
              onCambiar={cambiar}
            />
            <CampoSelect
              label="Tratamiento pareja"
              campo="sifilisTratamientoPareja"
              opciones={OPCIONES_SI_NO_NC}
              datos={datos}
              onCambiar={cambiar}
            />
          </div>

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
          </div>

          {esTercero ? (
            <div className="embarazo-fila">
              <CampoSelect
                label="Estreptococo"
                campo="estreptococo"
                opciones={OPCIONES_PO_NE_NO}
                datos={datos}
                onCambiar={cambiar}
              />
              <CampoSelect
                label="Preparación para el parto"
                campo="preparacionParto"
                opciones={OPCIONES_S_N}
                datos={datos}
                onCambiar={cambiar}
              />
              <CampoSelect
                label="Consejería en lactancia"
                campo="consejeriaLactancia"
                opciones={OPCIONES_S_N}
                datos={datos}
                onCambiar={cambiar}
              />
            </div>
          ) : null}
        </div>
      </div>
    </div>
  )
}
