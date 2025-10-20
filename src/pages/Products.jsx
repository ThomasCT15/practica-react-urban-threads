import './Products.css'
import Header from "../components/Header";
import CardsProducts from '../components/CardsProducts';

function Products() {
    return (
        <div>
            <Header />
            <h1>NUESTRA COLECCIÓN</h1>
            <h2>Estilo urbano para cada ocasión</h2>
        <CardsProducts />

        </div>
    )
}

export default Products