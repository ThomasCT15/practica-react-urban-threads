import './Products.css'
import Header from "../components/Header";
import CardsProducts from '../components/CardsProducts';
import Footer from '../components/Footer';

function Products() {
    return (
        <div>
            <Header />
            <h1>NUESTRA COLECCIÓN</h1>
            <h2>Estilo urbano para cada ocasión</h2>
        <CardsProducts />
        <Footer />
        </div>
    )
}

export default Products