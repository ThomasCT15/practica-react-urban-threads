import './InfoHome.css'
import design from '../assets/IMG/icons/design.png'
import check from '../assets/IMG/icons/check.png'
import fast from '../assets/IMG/icons/fast.png'

function InfoHome() {
    return (
        <nav className="info">
            <div className="descrip">
                <img className='infoIcons' src={design} alt="" />
                <h3 className='titleIcons'>DISEÑO ÚNICO</h3>
                <p>Piezas exclusivas con estética urbana y minimalista</p>
            </div>
            <div className="descrip">
                <img className='infoIcons' src={check} alt="" />
                    <h3 className='titleIcons'>CALIDAD PREMIUM</h3>
                    <p>Materiales de alta calidad para máxima durabilidad</p>
            </div>
            <div className="descrip fast">
                <img className='infoIcons' src={fast} alt="" />
                    <h3 className='titleIcons'>ENVÍO RÁPIDO</h3>
                    <p>Entrega express en 24-48 horas</p>
            </div>
        </nav>
    )
}

export default InfoHome