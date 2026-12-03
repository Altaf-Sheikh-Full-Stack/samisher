import Button from "../../../Design/Button/Button";
import Box from "../../../Design/Container/Box/Box";
import Text from "../../../Design/Texts/Text";
import "./CTA.css";

import img1 from '../../../assets/People/image 125.webp'
import img2 from '../../../assets/People/image 126.webp'
import img3 from '../../../assets/People/image 127.webp'
import img4 from '../../../assets/People/image 128.webp'
import Container from "../../../Design/Container/Container";

import Bot1 from '../../../assets/Hero/Bot/Component 23.svg'
import Bot2 from '../../../assets/Hero/Bot/Component 24.svg'
import Bot3 from '../../../assets/Hero/Bot/Component 25.svg'
import Bot4 from '../../../assets/Hero/Bot/Component 26.svg'


import Human1 from '../../../assets/Hero/Humen/frame_2_1x.webp'
import Human2 from '../../../assets/Hero/Humen/frame_3_1x.webp'
import Human3 from '../../../assets/Hero/Humen/frame_4_1x.webp'
import Human4 from '../../../assets/Hero/Humen/frame_5_1x.webp'
import { getWorkOSSignUpUrl } from '../../pages/Auth/workos'


const CTA = () => {
    return (
        <Container className="CTA-Box">
        <Container className="CTA" color="Secondary" >
            <Container color="Secondary" className="CTA-Left">
                <Text color="Black"  font="Geist" textType="H2">
                    Free Trial + $200 Free Credit
                </Text>
                <Text textType="Text" color="Dark">
                    Get a clear plan for the right prospects, message, and meeting volume—before you commit to a campaign.
                </Text>
            </Container>
            <Box variant="White" className="CTA-Right" >
                <Box>
                    <Text color="Black" font="Onest" textType="H2" weight="800">$99<span style={{fontSize:'18px', fontWeight:'400'}}>/Campaign</span></Text>                    
                </Box>
                <Box className="CTA-Right-Info">
                    <Container className="CTA-Left-Child-1">
                        <Container className="CTA-Left-Child-2-Child" >
                            <img src={Bot1} alt="" width={18} />
                            <img src={Bot2} alt="" width={18} />
                            <img src={Bot3} alt="" width={18} />
                            <img src={Bot4} alt="" width={18} />
                        </Container>
                        <Text textType="Text" font="Geist" weight="500" color="Black">Million of Agents</Text>
                    </Container>
                     <Container className="CTA-Left-Child-1">
                        <Container className="CTA-Left-Child-2-Child" >
                            <img src={Human1} alt="" width={18} />
                            <img src={Human2} alt="" width={18} />
                            <img src={Human3} alt="" width={18} />
                            <img src={Human4} alt="" width={18} />
                        </Container>
                        <Text textType="Text" font="Geist" weight="500" color="Black">Globle SDRs</Text>
                    </Container>
                    <Text textType="Text" font="Geist" weight="500" color="Black">✦ &nbsp; Outreach from 100+ Channels</Text>
                    <Text textType="Text" font="Geist" weight="500" color="Black">✦ &nbsp; USA, UK, Australia focused</Text>
                    <Text textType="Text" font="Geist" weight="500" color="Black">✦ &nbsp; (Email + Call + Ads + Reffreal + Social)</Text>
                    <Text textType="Text" font="Geist" weight="500" color="Black">✦ &nbsp; Unlimited warm leads</Text>
                    <Text textType="Text" font="Geist" weight="500" color="Black">✦ &nbsp; $0 Upfront</Text>
                    <Text textType="Text" font="Geist" weight="500" color="Black">✦ &nbsp; $0 Montly or anually</Text>
                    <Text textType="Text" font="Geist" weight="500" color="Black">✦ &nbsp; Dedicated sales Team</Text>
                    <Text textType="Text" font="Geist" weight="500" color="Black">✦ &nbsp; 24/7 Support</Text>
                </Box>
                <Box>
                    <Button size="Large" onClick={() => window.location.assign(getWorkOSSignUpUrl(window.location.origin))}>
                        Start Campaign
                    </Button>
                </Box>
                <Box className="CTA-Right-Reviews">
                    <Box className="CTA-Right-Reviews-Imgs">
                        <img src={img1} alt="" loading="lazy" decoding="async" />
                        <img src={img2} alt="" loading="lazy" decoding="async" />
                        <img src={img3} alt="" loading="lazy" decoding="async" />
                        <img src={img4} alt="" loading="lazy" decoding="async" />
                    </Box>
                    <Box>
                        <Text textType="H6">✦✦✦✦✦</Text>
                        <Text textType="Text" color="Dark">Loved by 25+ founders</Text>
                    </Box>
                </Box>
            </Box>

        </Container>
        </Container>
    );
};

export default CTA;
