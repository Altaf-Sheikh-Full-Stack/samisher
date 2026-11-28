
import Button from "../../../Design/Button/Button"
import Container from "../../../Design/Container/Container"
import Text from "../../../Design/Texts/Text"
import './Price.css'

import Bot1 from '../../../assets/Hero/Bot/Component 23.svg'
import Bot2 from '../../../assets/Hero/Bot/Component 24.svg'
import Bot3 from '../../../assets/Hero/Bot/Component 25.svg'
import Bot4 from '../../../assets/Hero/Bot/Component 26.svg'

import Human1 from '../../../assets/Hero/Humen/frame_2_1x.webp'
import Human2 from '../../../assets/Hero/Humen/frame_3_1x.webp'
import Human3 from '../../../assets/Hero/Humen/frame_4_1x.webp'
import Human4 from '../../../assets/Hero/Humen/frame_5_1x.webp'

const Price = () => {
    return (
        <Container className="Price"  >
            <Container className="Price-Box">
            <Container className="Price-Left">
                <Container className="Price-Left-Child">
                    <Container className="Price-Left-Child-1">
                        <Container className="Price-Left-Child-1-Child" >
                            <img src={Bot1} alt="" width={18} />
                            <img src={Bot2} alt="" width={18} />
                            <img src={Bot3} alt="" width={18} />
                            <img src={Bot4} alt="" width={18} />
                        </Container>
                        <Text textType="H6" font="Geist" weight="500" color="Black">Million of Agents</Text>
                    </Container>

                    <Container className="Price-Left-Child-2">
                        <Container className="Price-Left-Child-2-Child" >
                            <img src={Human1} alt="" width={18} />
                            <img src={Human2} alt="" width={18} />
                            <img src={Human3} alt="" width={18} />
                            <img src={Human4} alt="" width={18} />
                        </Container>
                        <Text textType="H6" font="Geist" weight="500" color="Black">Globle SDRs</Text>
                    </Container>
                    <Text textType="H6" font="Geist" weight="500" color="Black">✦ &nbsp; Outreach from 100+ Channels</Text>
                    <Text textType="H6" font="Geist" weight="500" color="Black">✦ &nbsp; USA, UK, Australia focused</Text>
                    <Text textType="H6" font="Geist" weight="500" color="Black">✦ &nbsp; (Email + Call + Ads + Reffreal + Social)</Text>
                    <Text textType="H6" font="Geist" weight="500" color="Black">✦ &nbsp; Unlimited warm leads</Text>
                </Container> <br />
                <Container className="Price-Right-Child">
                    <Text textType="H6" font="Geist" weight="500" color="Black">✦ &nbsp; $0 Upfront</Text>
                    <Text textType="H6" font="Geist" weight="500" color="Black">✦ &nbsp; $0 Montly or anually</Text>
                    <Text textType="H6" font="Geist" weight="500" color="Black">✦ &nbsp; Pay when deal closed</Text>
                    <Text textType="H6" font="Geist" weight="500" color="Black">✦ &nbsp; Dedicated sales Team</Text>
                    <Text textType="H6" font="Geist" weight="500" color="Black">✦ &nbsp; 24/7 Support</Text>
                </Container>
            </Container>
            <Container className="Price-Right">
                <Text textType="H1" font="Onest" weight="800" color="Black" >
                    $99 <span style={{fontSize:'16px', fontWeight:'400'}}>/Campaign</span>
                </Text>
                
                <Button >Start Campaign ($500 Free Credit)</Button>
                
            </Container>
            </Container>
        </Container>
    )
}

export default Price