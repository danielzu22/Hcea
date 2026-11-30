import BotonInicio from '../ui/BotonInicio.jsx'
import Header from './Header.jsx'
import TabsSistema from './TabsSistema.jsx'
import PatientBanner from './PatientBanner.jsx'
import VerticalMenu from './VerticalMenu.jsx'

// Armazón de la aplicación maquetada: header + pestañas del sistema + cabezal
// (hospital/fecha/accesos) + menú vertical + contenido.
export default function SampleShell({ children }) {
  return (
    <>
      <Header />
      <TabsSistema />
      <PatientBanner />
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
