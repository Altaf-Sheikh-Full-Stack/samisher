import Container from "../../../Design/Container/Container"
import Blogs from "../../Components/Blogs/Blogs/Blogs"
import Navbar from "../../Components/Navbar/Navbar"
import './Framework.css'



const Framework = () => {
    return (
        <Container className="Framework">
            <Navbar />
            <Blogs />
        </ Container>
    )
}

export default Framework