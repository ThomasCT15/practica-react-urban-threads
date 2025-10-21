import './ContactContainer.css'
import mapa from '../assets/IMG/icons/mapa.png'
import telefono from '../assets/IMG/icons/telefono.png'
import email from '../assets/IMG/icons/email.png'
import horario from '../assets/IMG/icons/reloj.png'

function ContactContainer() {
    return (
        <div className="contactContainer">
                <nav className="contacto">
                    <h3>INFORMACIÓN DE CONTACTO</h3>
                    <div className="infoCards">
                        <div className="cards">
                            <img src={mapa} alt="" />
                            <div>
                                <h4>DIRECCIÓN</h4>
                                <p>Calle Urban Style 123
                                    <br />28001 Madrid, España
                                </p>
                            </div>
                        </div>
                        <div className="cards">
                            <img src={telefono} alt="" />
                            <div>
                                <h4>TELÉFONO</h4>
                                <p>+34 91 123 45 67
                                </p>
                            </div>
                        </div>
                        <div className="cards">
                            <img src={email} alt="" />
                            <div>
                                <h4>EMAIL</h4>
                                <p>info@urbanthreads.com
                                </p>
                            </div>
                        </div>
                        <div className="cards">
                            <img src={horario} alt="" />
                            <div>
                                <h4>HORARIO</h4>
                                <p>Lun - Vie: 9:00 - 18:00
                                    <br />Sáb: 10:00 - 14:00
                                </p>
                            </div>
                        </div>
                    </div>
                </nav>
            </div>
    )
}

export default ContactContainer