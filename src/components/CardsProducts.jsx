import './CardsProducts.css'
import camiseta from '../assets/IMG/products/camiseta.png'
import chaqueta from '../assets/IMG/products/chaqueta.png'
import gorra from '../assets/IMG/products/gorra.png'
import Jeans from '../assets/IMG/products/Jeans.png'
import sudadera from '../assets/IMG/products/sudadera.png'
import zapatillas from '../assets/IMG/products/zapatillas.png'

function CardsProducts (){
    return(
        <section classname="cards">
        <article classname="productcCard">
            <img src={camiseta} alt="" />
            <div classname="productInfo">
                <h3>Camiseta Básica Urban</h3>
                <p>Algodón 100% orgánico</p>
                <div classname="productFooter">
                    <h4>€29</h4>
                    <button classname="addCar">Añadir</button>
                </div>
            </div>
        </article>
        <article classname="productcCard">
            <img src={Jeans} alt="" />
            <div classname="productInfo">
                <h3>Jeans Slim Fit</h3>
                <p>Denim premium stretch</p>
                <div classname="productFooter">
                    <h4>€89</h4>
                    <button classname="addCar">Añadir</button>
                </div>
            </div>
        </article>
        <article classname="productcCard">
            <img src={sudadera} alt="" />
            <div classname="productInfo">
                <h3>Sudadera Oversiza</h3>
                <p>Algodón French Terry</p>
                <div classname="productFooter">
                    <h4>€65</h4>
                    <button classname="addCar">Añadir</button>
                </div>
            </div>
        </article>
        <article classname="productcCard">
            <img src={chaqueta} alt="" />
            <div classname="productInfo">
                <h3>Chaqueta Bomber</h3>
                <p>Nylon resistente al agua</p>
                <div classname="productFooter">
                    <h4>€120</h4>
                    <button classname="addCar">Añadir</button>
                </div>
            </div>
        </article>
        <article classname="productcCard">
            <img src={gorra} alt="" />
            <div classname="productInfo">
                <h3>Gorra Snapback</h3>
                <p>Bordado premium</p>
                <div classname="productFooter">
                    <h4>€35</h4>
                    <button classname="addCar">Añadir</button>
                </div>
            </div>
        </article>
        <article classname="productcCard">
            <img src={zapatillas} alt="" />
            <div classname="productInfo">
                <h3>Zapatillas Urban</h3>
                <p>Suela de goma antideslizante</p>
                <div classname="productFooter">
                    <h4>€95</h4>
                    <button classname="addCar">Añadir</button>
                </div>
            </div>
        </article>
    </section>
    )
}

export default CardsProducts