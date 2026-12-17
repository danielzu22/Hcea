import BotonInicio from '../ui/BotonInicio.jsx'
import Header from './Header.jsx'
import TabsSistema from './TabsSistema.jsx'
import PatientBanner from './PatientBanner.jsx'
import VerticalMenu from './VerticalMenu.jsx'
import PatientMenu from './PatientMenu.jsx'

// Armazón de la aplicación maquetada: header + pestañas del sistema + cabezal
// (hospital/fecha/accesos) + menú vertical + contenido. Si se pasa un paciente,
// el cabezal y el menú pasan a ser los del paciente (ficha / Historia clínica).
export default function SampleShell({ children, paciente = null, embarazo = false }) {
  return (
    <>
      <Header />
      <TabsSistema />
      <PatientBanner paciente={paciente} />
      <section className="main-section">
        <div className="container">
          <div className="main-layout">
            {paciente ? (
              <PatientMenu paciente={paciente} embarazo={embarazo} />
            ) : (
              <VerticalMenu />
            )}
            <div className="main-content">{children}</div>
          </div>
        </div>
      </section>
      <BotonInicio />
    </>
  )
}
