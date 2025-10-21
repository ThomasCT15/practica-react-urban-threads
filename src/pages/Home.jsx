import './Home.css'
import { useNavigate } from 'react-router-dom'
import Header from "../components/Header";
import InfoHome from '../components/InfoHome';
import Footer from '../components/Footer';

function Home() {
    const navigate = useNavigate()

    return (
        <div>
            <Header />
            <main>
                <div className="mainMenu">
                    <h2>ESTILO URBANO <span>REDEFINIDO</span></h2>
                    <p>Descubre nuestra colección exclusiva de ropa urbana minimalista</p>
                    <button type="button" className="explorecolecc" onClick={() => navigate('/products')}>EXPLORAR COLECCIÓN</button>
                </div>
            </main>
            <InfoHome />
            <Footer />
        </div>
    )

}

export default Home