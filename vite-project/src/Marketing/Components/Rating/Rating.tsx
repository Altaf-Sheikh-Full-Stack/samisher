import Container from "../../../Design/Container/Container"
import Text from "../../../Design/Texts/Text"
import './Rating.css'


import img1 from '../../../assets/People/image 125.webp'
import img2 from '../../../assets/People/image 126.webp'
import img3 from '../../../assets/People/image 127.webp'
import img4 from '../../../assets/People/image 128.webp'
import img5 from '../../../assets/People/image 129.webp'
import Image from "../../../Design/Img/Img"

const Rating = () => {
    return (
        <Container className="Rating" color="Transparent" >
            <Container className="Rating-Imgs" color="Transparent" >
                <Image highRes={img1} lowRes={img1} alt="" height={40} width={40} />
                <Image highRes={img2} lowRes={img2} alt="" height={40} width={40} />
                <Image highRes={img3} lowRes={img3} alt="" height={40} width={40} />
                <Image highRes={img4} lowRes={img4} alt="" height={40} width={40} />
                <Image highRes={img5} lowRes={img5} alt="" height={40} width={40} />
                
            </Container>
            <Container className="Rating-Info" color="Transparent" >
               
                <Container className="Rating-Info-Text" color="Transparent">
                    <Text color="Lite">Highy rated by Sales/GTM</Text>
                </Container>
                 <Container className="Rating-Stars" color="Transparent">
                    <Container color="Transparent" className="Rating-star-1" >★</Container>
                    <Container color="Transparent" className="Rating-star-1" >͙͘͡★</Container>
                    <Container color="Transparent" className="Rating-star-1" >͙͘͡★</Container>
                    <Container color="Transparent" className="Rating-star-1" >͙͘͡★</Container>
                    <Container color="Transparent" className="Rating-star-1" >͙͘͡★</Container>
                    <Text color="Lite">(47+)</Text>
                
                </Container>
            </Container>

        </Container>
    )
}


export default Rating