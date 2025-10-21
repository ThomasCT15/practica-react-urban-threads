import './Header.css'
import { Link } from 'react-router-dom'

function Header () {
    return(
        <header>
        <nav className="headerContainer">
            <h2 className="headerTitle">URBAN THREADS</h2>
            <nav className="headerNavLinks">
                <Link className="headerToplinks" to="/">Inicio</Link>
                <Link className="headerToplinks" to="/products">Productos</Link>
                <Link className="headerToplinks" to="/contact">Contacto</Link>
            </nav>
        </nav>
    </header>
    )
}

export default Header