import Container from "../../../Design/Container/Container"
import Text from "../../../Design/Texts/Text"
import './Showcase.css'
import img from '../../../assets/Showcase/component_145 (1).webp'
import img1 from '../../../assets/Showcase/component_none.webp'
import img2 from '../../../assets/Showcase/component_147 (1).webp'
import Image from "../../../Design/Img/Img"

import Human1 from '../../../assets/People/image 125.webp'
import Human2 from '../../../assets/People/image 126.webp'
import Human3 from '../../../assets/People/image 127.webp'

const Showcase = () => {
    return (
        <Container className="Showcase">
            <Container className="Showcase-1">
                <Container className="Showcase-1-Left">
                    <Image highRes={img} lowRes={img} />
                </Container>
                <Container className="Showcase-1-Right">
                    <Container className="Showcase-1-Right-Hero">
                        <Text font="Geist" textType="H3" weight="500" color="Black">Multi-channel outreach</Text>
                        <Text textType="H5" >I will find and connect with SMBs to generate B2B clients through multi-channel outreach.</Text>
                    </Container>
                    <Container className="Showcase-1-Right-Points">
                        <Container className="Showcase-1-Right-Points-1" >
                            <Text textType="Text" color="Black">✦ &nbsp;Lead generation</Text>
                            <Text textType="Text" color="Black">✦ &nbsp;Prospect research</Text>
                        </Container>
                        <Container className="Showcase-1-Right-Points-1">
                            <Text textType="Text" color="Black">✦ &nbsp;Social + Email + Phone outreach</Text>
                            <Text textType="Text" color="Black">✦ &nbsp;Follow-ups</Text>
                        </Container>
                    </Container>
                    <Container className="Showcase-1-Right-Testimonial">

                        <Text textType="H5" color="Black" font="Geist"> <q>Samisher has been a trusted partner in our growth. Their outbound expertise helped us build a $1M pipeline in just six months. Highly recommended.</q></Text>
                        <Container className="Showcase-1-Right-Testimonial-User">
                            <Image highRes={Human1} lowRes={Human1} width={40} height={40} />
                            <Container>
                                <Text color="Black">Sid Sijbrandij</Text>
                                <Text>Founder & CEO, GitLab</Text>
                            </Container>
                        </Container>
                    </Container>
                </Container>
            </Container>


            <Container className="Showcase-2">

                
                <Container className="Showcase-1-Right">
                    <Container className="Showcase-1-Right-Hero">
                        <Text font="Geist" textType="H3" weight="500" color="Black">Meeting Scheduling</Text>
                        <Text textType="H5" >Samisher will turn interested prospects into scheduled appointments by coordinating with decision-makers and managing their availability.</Text>
                    </Container>
                    <Container className="Showcase-1-Right-Points">
                        <Container className="Showcase-1-Right-Points-1" >
                            <Text textType="Text" color="Black">✦ &nbsp;Calendar management.</Text>
                            <Text textType="Text" color="Black">✦ &nbsp;Meeting coordination.</Text>
                        </Container>
                        <Container className="Showcase-1-Right-Points-1">
                            <Text textType="Text" color="Black">✦ &nbsp;Time confirmation.</Text>
                            <Text textType="Text" color="Black">✦ &nbsp;Appointment scheduling.</Text>
                        </Container>
                    </Container>
                    <Container className="Showcase-1-Right-Testimonial">

                        <Text textType="H5" color="Black" font="Geist"><q>Samisher has been a trusted partner in our growth. Their outbound expertise helped us build a $1M pipeline in just six months. Highly recommended.</q></Text>
                        <Container className="Showcase-1-Right-Testimonial-User">
                            <Image highRes={Human2} lowRes={Human2} width={40} height={40} />
                            <Container>
                                <Text color="Black">John Flip</Text>
                                <Text>Founder & CEO, Flip Inc.</Text>
                            </Container>
                        </Container>
                    </Container>
                </Container>
                <Container className="Showcase-1-Left">
                    <Image highRes={img1} lowRes={img1} />
                </Container>
            </Container>


            <Container className="Showcase-3">
                <Container className="Showcase-3-Left">
                    <Image highRes={img2} lowRes={img2} />
                </Container>
                <Container className="Showcase-1-Right">
                    <Container className="Showcase-1-Right-Hero">
                        <Text font="Geist" textType="H3" weight="500" color="Black">Deal Closing Support</Text>
                        <Text textType="H5" >I will support you in closing deals by providing qualified prospects, sharing lead insights, and assisting throughout the sales process until the final decision.</Text>
                    </Container>
                    <Container className="Showcase-1-Right-Points">
                        <Container className="Showcase-1-Right-Points-1" >
                            <Text textType="Text" color="Black">✦ &nbsp;Share lead insights.</Text>
                            <Text textType="Text" color="Black">✦ &nbsp;Prepare prospect details.</Text>
                        </Container>
                        <Container className="Showcase-1-Right-Points-1">
                            <Text textType="Text" color="Black">✦ &nbsp;Support negotiations.</Text>
                            <Text textType="Text" color="Black">✦ &nbsp;Assist deal closure.</Text>
                        </Container>
                    </Container>
                    <Container className="Showcase-1-Right-Testimonial">

                        <Text textType="H5" color="Black" font="Geist"><q>Samisher has been a trusted partner in our growth. Their outbound expertise helped us save a $1M in cost just six months. Highly recommended.</q></Text>
                        <Container className="Showcase-1-Right-Testimonial-User">
                            <Image highRes={Human3} lowRes={Human3} width={40} height={40} />
                            <Container>
                                <Text color="Black">Mence karlos</Text>
                                <Text>Founder & CEO, Drulop</Text>
                            </Container>
                        </Container>
                    </Container>
                </Container>
            </Container>
        </Container>
    )
}

export default Showcase