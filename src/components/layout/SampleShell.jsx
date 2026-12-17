import BotonInicio from '../ui/BotonInicio.jsx'
import Header from './Header.jsx'
import TabsSistema from './TabsSistema.jsx'
import PatientBanner from './PatientBanner.jsx'
import VerticalMenu from './VerticalMenu.jsx'

// Armazón de la aplicación maquetada: header + pestañas del sistema + cabezal
// (hospital/fecha/accesos) + menú vertical + contenido. Si se pasa un paciente,
// el cabezal muestra los datos de ese paciente en lugar del hospital.
export default function SampleShell({ children, paciente = null }) {
  return (
    <>
      <Header />
      <TabsSistema />
      <PatientBanner paciente={paciente} />
      <section className="main-section">
        <div className="container">
          <div className="main-layout">
            <VerticalMenu />
            <div className="main-content">{children}</div>
          </div>
        </div>
      </section>
      <BotonInicio />
    </>
  )
}
