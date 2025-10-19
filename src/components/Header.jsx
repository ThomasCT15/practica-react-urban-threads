import './Header.css'

function Header () {
    return(
        <header>
        <nav className="headerContainer">
            <h2 className="headerTitle">URBAN THREADS</h2>
            <nav className="headerNavLinks">
                <a className="headerToplinks" href="/Index.html">Inicio</a>
                <a className="headerToplinks" href="/SRC/VIEWS/productos.html">Productos</a>
                <a className="headerToplinks" href="/SRC/VIEWS/contacto.html">Contacto</a>
            </nav>
        </nav>
    </header>
    )
}

export default Header