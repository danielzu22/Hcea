// Sección de la ficha / Historia clínica: cabezal con el título y el cuerpo.
// La usan el Resumen del paciente y la pantalla de Consulta.
export default function SeccionFicha({
  titulo,
  Icono,
  tono = 'azul',
  extra,
  accion,
  centrada = false,
  className = '',
  children,
}) {
  const clases = [
    'ficha-seccion',
    `ficha-seccion--${tono}`,
    centrada ? 'ficha-seccion--centrada' : '',
    accion ? 'ficha-seccion--con-accion' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <section className={clases}>
      <header className="ficha-seccion__cabecera">
        <span className="ficha-seccion__titulo">
          {Icono ? <Icono size={17} strokeWidth={1.8} aria-hidden="true" /> : null}
          {titulo}
        </span>
        {extra ? <span className="ficha-seccion__extra">{extra}</span> : null}
        {accion ? <span className="ficha-seccion__accion-slot">{accion}</span> : null}
      </header>
      <div className="ficha-seccion__cuerpo">{children}</div>
    </section>
  )
}
