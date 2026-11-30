import Container from "../../../Design/Container/Container"
import Text from "../../../Design/Texts/Text"
import './Showcase.css'
import img from '../../../assets/Showcase/component_145 (1).webp'
import img1 from '../../../assets/Hero/Process/component_143.webp'
import img2 from '../../../assets/Showcase/component_145 (2).webp'
import Image from "../../../Design/Img/Img"



const Showcase = () => {
    return (
        <Container className="Showcase">
            <Container className="Showcase-1">
                <Container className="Showcase-1-Left">
                    <Image highRes={img} lowRes={img} />
                </Container>
                <Container className="Showcase-1-Right">
                    <Container>
                        <Text font="Geist" textType="H3" color="Black">Multi chnnel outreach</Text>
                        <Text>We build the infrastructure and deploy coordinated outbound across email, calling, and LinkedIn.</Text>
                    </Container>
                    <Container>
                        <Text>Point</Text>
                        <Text>Point</Text>
                        <Text>Point</Text>
                    </Container>
                    <Container>
                        <Text>Testomonal</Text>
                        <Container>
                            <Image />
                            <Container>
                                <Text>Name</Text>
                                <Text>Postion</Text>
                            </Container>
                        </Container>
                    </Container>
                </Container>
            </Container>


            <Container className="Showcase-2">

                <Container className="Showcase-2-Right">
                    <Container>
                        <Text font="Geist" textType="H3" color="Black">Book Meeting</Text>
                        <Text>We build the infrastructure and deploy coordinated outbound across email, calling, and LinkedIn.</Text>
                    </Container>
                    <Container>
                        <Text>Point</Text>
                        <Text>Point</Text>
                        <Text>Point</Text>
                    </Container>
                    <Container>
                        <Text>Testomonal</Text>
                        <Container>
                            <Image />
                            <Container>
                                <Text>Name</Text>
                                <Text>Postion</Text>
                            </Container>
                        </Container>
                    </Container>
                </Container>
                <Container className="Showcase-2-Left">
                    <Image highRes={img1} lowRes={img1} />
                </Container>
            </Container>


            <Container className="Showcase-3">
                <Container className="Showcase-3-Left">
                    <Image highRes={img2} lowRes={img2} />
                </Container>
                <Container className="Showcase-3-Right">
                    <Container>
                        <Text font="Geist" textType="H3" color="Black">Close deal</Text>
                        <Text>We build the infrastructure and deploy coordinated outbound across email, calling, and LinkedIn.</Text>
                    </Container>
                    <Container>
                        <Text>Point</Text>
                        <Text>Point</Text>
                        <Text>Point</Text>
                    </Container>
                    <Container>
                        <Text>Testomonal</Text>
                        <Container>
                            <Image />
                            <Container>
                                <Text>Name</Text>
                                <Text>Postion</Text>
                            </Container>
                        </Container>
                    </Container>
                </Container>
            </Container>
        </Container>
    )
}

export default Showcase