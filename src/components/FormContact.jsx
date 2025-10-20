import './FormContact.css'

function FormContact () {
    return(
        <nav className="formContainer">
            <h3>ENVÍANOS UN MENSAJE</h3>
            <div className="infoform">
                <p>Demo: Este es un formulario de demostración. Los mensajes no se enviarán realmente.</p>
            </div>
            <form className="formulario">
                <div className="nombreApellidos">
                    <label className="label" htmlFor="nombre">NOMBRE</label>
                    <label className="label labelApe" htmlFor="apellidos">APELLIDOS</label>
                </div>
                <div>
                    <input className="inputNA" type="text" id="nombre" name="nombre" required />
                    <input className="inputNA" type="text" id="apellidos" name="apellidos" required />
                </div>

                <label className="label" htmlFor="email">EMAIL</label>
                <input type="email" id="email" name="email" required />

                <label className="label" htmlFor="asuntos">ASUNTO</label>
                <select className="opciones" name="asuntos" id="asuntos">
                    <option value="">Selecciona un asunto</option>
                    <option value="consulta">Consulta General</option>
                    <option value="producto">Informacion de producto</option>
                    <option value="pedido">Estado de pedido</option>
                    <option value="devoluciones">Devoluciones</option>
                    <option value="otro">Otro</option>
                </select>

                <label className="label" htmlFor="mensaje">Mensaje</label>
                <textarea id="mensaje" name="mensaje" rows="4" required></textarea>

                <button className="sendMessage" type="submit">ENVIAR MENSAJE</button>
            </form>
        </nav>
    )
}

export default FormContact