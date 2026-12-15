import { estadoInicial } from '../data/seed.js'

// Estados guardados con una versión anterior de la base simulada se migran
// a la versión actual. "equipos" y "consultas" cambiaron de forma (asignación
// de equipo, firmas por participante), así que se re-siembran; "pacientes"
// también se re-siembra para que las consultas coincidan con la agenda.
export function migrarEstado(datos) {
  if (!datos || typeof datos !== 'object') return null

  const base = estadoInicial()

  return {
    ...base,
    guardadoEn: datos.guardadoEn ?? null,
    usuario: datos.usuario ?? base.usuario,
    // Tablas que cambiaron: se re-siembran.
    equipos: base.equipos,
    consultas: base.consultas,
    pacientes: base.pacientes,
    // La secuencia queda coherente con lo re-sembrado; se conserva sólo la de
    // interconsultas para no pisar ids de esa muestra.
    secuencia: {
      ...base.secuencia,
      interconsulta: datos.secuencia?.interconsulta ?? base.secuencia.interconsulta,
    },
    interconsultas: Array.isArray(datos.interconsultas) ? datos.interconsultas : base.interconsultas,
  }
}
