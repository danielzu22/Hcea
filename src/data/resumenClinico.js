// Datos de ejemplo para la pantalla "Resumen del paciente" (Historia clínica).
// Es una muestra de interfaz: el contenido clínico es el mismo para todos los
// pacientes; lo que cambia es el cabezal con los datos del paciente elegido.

export const PROBLEMAS_ACTIVOS = [
  'ENFERMEDAD AUTOINMUNE',
  'VIVIENDA EN CONDICIONES PRECARIAS',
  'DIABETES TIPO1',
  'DIABETES TIPO 1',
  'DEPRESIÓN MODERADA',
  'CONTROL',
  'REPETICIÓN DE MEDICACIÓN',
  'CÁNCER RENAL',
  'HIPERTENSIÓN ARTERIAL',
  'FOLICULITIS ULCERADA',
  'ASIGNACIÓN FAMILIAR/ MIDES',
  'ARTROSIS DE RODILLAS',
  'HIPERTENSIÓN ARTERIAL',
  'ASIGNACIÓN FAMILIAR',
]

export const ANTECEDENTES_PERSONALES = ['DIABETES MELLITUS TIPO 1']

export const ANTECEDENTES_FAMILIARES = ['DIABETES MELLITUS', 'HIPERTENSIÓN ARTERIAL']

export const SUCESOS_VITALES = ['ENFERMEDAD CÓNYUGE O HIJO']

export const ULTIMA_CONSULTA = {
  fecha: '18/12/26',
  unidad: 'HOSPITAL DEL CERRO',
  consulta: 'Consulta de control',
}

export const GESTACION = {
  pesoAnterior: '54',
  talla: '165',
  embarazoPlaneado: 'Sí',
  fum: '01/09/2026',
  fpp: '11/06/2027',
  semanas: '15',
  dias: '2',
  edadGestacional: '15 semanas + 2 días',
  confirmadoPor:
    'Realizar cálculo de FPP y de edad gestacional por fecha de primer ecografía (Ecografía < a 20 semanas (En función del diámetro biparietal))',
  confirmado: 'No',
}

export const CONTROLES_EMBARAZO = [
  {
    fecha: '16/12/26',
    profesional: 'BURGUEÑO FERNANDO',
    unidad: 'HOSPITAL DEL CERRO',
  },
]
