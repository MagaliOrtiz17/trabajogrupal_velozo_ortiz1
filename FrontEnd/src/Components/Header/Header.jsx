
import './Header.css';  // --->Importar la Hoja de Estilos

function Header() {
  return (
    <header className="Encabezado">
      <img className="logo" src="/logo.png" alt="Logo Cafetería" title="Logo" />
      <div className="menu">
        <a href="#">Nosotros</a>
        <a href="#">Cafés</a>
        <a href="#" className="btn">Contacto</a>
      </div>
    </header>
  )
}

export default Header
