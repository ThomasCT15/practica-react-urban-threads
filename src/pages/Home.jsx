import './Home.css'
import Header from "../components/Header";
import InfoHome from '../components/InfoHome';
import Footer from '../components/Footer';

function Home() {
    return (
        <body>
            <Header />
                <main >
                    <div className="mainMenu">
                        <h2>ESTILO URBANO <span>REDEFINIDO</span></h2>
                        <p>Descubre nuestra colección exclusiva de ropa urbana minimalista</p>
                        <button type="button" className="explorecolecc" onClick="verProductos()">EXPLORAR COLECCIÓN</button>
                    </div>
                </main>
                <InfoHome />
                <Footer />
        </body>      
    )
}

export default Home