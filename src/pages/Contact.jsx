import './Contact.css'
import ContactContainer from "../components/ContactContainer"
import Footer from "../components/Footer"
/* import FormContact from "../components/FormContact" */
import Header from "../components/Header"

function Contact() {
    return (
        <div>
            <Header />
            <h1>CONTACTO</h1>
            <h2>¿Tienes alguna pregunta? Nos encantaria escucharte</h2>
            <ContactContainer />
            {/* <FormContact /> */}
            <Footer />
        </div>
    )
}

export default Contact