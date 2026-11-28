import Container from '../../../Design/Container/Container'
import Navbar from '../../Components/Navbar/Navbar'
import Testimonials from '../../Components/Testimonials/Testimonials'
import './CustomerSuccess.css'

const CustomerSuccess = () => {
    return (
        <Container className="CustomerSuccess">
            <Navbar />
            <Testimonials/>
        </Container>
    )
}

export default CustomerSuccess