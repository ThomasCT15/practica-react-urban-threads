import './Home.css'
import Header from "../components/Header";
import InfoHome from '../components/InfoHome';

function Home() {
    return (
        <div>
            <Header />
            <body>
                <main >
                    <div class="mainMenu">
                        <h2>ESTILO URBANO <span>REDEFINIDO</span></h2>

                        <p>Descubre nuestra colección exclusiva de ropa urbana minimalista</p>

                        <button type="button" class="explorecolecc" onclick="verProductos()">EXPLORAR COLECCIÓN</button>
                    </div>
                </main>
                <InfoHome />
            </body>
        </div>
    )
}

export default Home