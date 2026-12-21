// Cálculos de edad gestacional y FPP usados en la Historia clínica de embarazo.

const MS_DIA = 24 * 60 * 60 * 1000

// Acepta fechas DD/MM/YYYY (datos de ejemplo) o YYYY-MM-DD (input date).
export function parseFecha(texto) {
  if (!texto) return null

  const dmy = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(texto)
  if (dmy) return new Date(Number(dmy[3]), Number(dmy[2]) - 1, Number(dmy[1]))

  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(texto)
  if (iso) return new Date(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3]))

  return null
}

function fechaSinHora(fecha) {
  return new Date(fecha.getFullYear(), fecha.getMonth(), fecha.getDate())
}

export function formatearFecha(fecha) {
  return `${String(fecha.getDate()).padStart(2, '0')}/${String(
    fecha.getMonth() + 1,
  ).padStart(2, '0')}/${fecha.getFullYear()}`
}

// Edad gestacional por FUM: diferencia entre la FUM y la fecha actual.
export function edadGestacionalPorFum(fum, fecha = new Date()) {
  const inicio = parseFecha(fum)
  if (!inicio) return { semanas: 0, dias: 0, texto: '—' }

  const dias = Math.floor((fechaSinHora(fecha) - inicio) / MS_DIA)
  if (dias < 0) return { semanas: 0, dias: 0, texto: '—' }

  const semanas = Math.floor(dias / 7)
  const resto = dias % 7

  return {
    semanas,
    dias: resto,
    texto: `${semanas} semana${semanas === 1 ? '' : 's'} + ${resto} día${
      resto === 1 ? '' : 's'
    }`,
  }
}

// FPP por FUM con la regla de Wahl: FUM + 1 año + 10 días - 3 meses.
export function fppPorFum(fum) {
  const inicio = parseFecha(fum)
  if (!inicio) return ''

  const fpp = new Date(
    inicio.getFullYear() + 1,
    inicio.getMonth(),
    inicio.getDate() + 10,
  )
  fpp.setMonth(fpp.getMonth() - 3)

  return formatearFecha(fpp)
}

// Convierte una FUM a YYYY-MM-DD para el input type="date".
export function fumAISO(fum) {
  const fecha = parseFecha(fum)
  if (!fecha) return ''

  return `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(
    2,
    '0',
  )}-${String(fecha.getDate()).padStart(2, '0')}`
}
