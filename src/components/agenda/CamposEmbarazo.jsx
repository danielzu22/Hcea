import Select from '../ui/Select.jsx'

// Campos reutilizables de los formularios de embarazo (Historia clínica).

export function CampoTexto({ label, defaultValue = '', corto = false, largo = false, numerico = false }) {
  return (
    <div className="embarazo-campo">
      <span className="embarazo-campo__label">{label}</span>
      <input
        type="text"
        className={[
          'embarazo-campo__input',
          corto ? 'embarazo-campo__input--corto' : '',
          largo ? 'embarazo-campo__input--largo' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        defaultValue={defaultValue}
        aria-label={label}
        inputMode={numerico ? 'numeric' : undefined}
      />
    </div>
  )
}

export function CampoSelect({ label, campo, opciones, datos, onCambiar }) {
  return (
    <div className="embarazo-campo">
      <span className="embarazo-campo__label">{label}</span>
      <Select
        ariaLabel={label}
        valor={datos[campo]}
        opciones={opciones}
        onChange={(valor) => onCambiar(campo, valor)}
      />
    </div>
  )
}

export function CampoFecha({ label, defaultValue = '' }) {
  return (
    <div className="embarazo-campo">
      <span className="embarazo-campo__label">{label}</span>
      <input
        type="date"
        className="embarazo-campo__fecha"
        defaultValue={defaultValue}
        aria-label={label}
      />
    </div>
  )
}

export function CampoTextarea({ label, placeholder = '', defaultValue = '', rows = 3 }) {
  return (
    <div className="embarazo-campo embarazo-campo--bloque">
      <span className="embarazo-campo__label">{label}</span>
      <textarea
        className="embarazo-campo__textarea"
        placeholder={placeholder}
        defaultValue={defaultValue}
        aria-label={label}
        rows={rows}
      />
    </div>
  )
}
