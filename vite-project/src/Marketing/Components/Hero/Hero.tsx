import Button from "../../../Design/Button/Button";
import Container from "../../../Design/Container/Container";
import Text from "../../../Design/Texts/Text";
import "./Hero.css";
import Rating from "../Rating/Rating";
import Process from "../Process/Process";
import img5 from '../../../assets/Hero/Component 27.svg'



const Hero = () => {
    return (
        <Container className="Home" color="Secondary">
            <Container className="Hero-Text-Img-box">
                <img className="" src={img5} alt="" />
            </Container>
                        <a href="https://www.tinyshelf.co/?ref=samisher.com" title="Featured on TinyShelf">
  <img src="https://www.tinyshelf.co/badge/tinyshelf-badge-light-5ca4026a.svg"
       alt="Featured on TinyShelf" width="150"/>
</a>
            <Container color="Transparent" className="Hero-Text">
                <Rating />
                <Container className="Hero-Text-Main" color="Transparent" >
                    <Text textType="H1" font="Onest" weight="700" color="White">
                        Sell to SMBs?  Done for you.
                    </Text> <br />

                    <Text textType="H5" font="Roboto" color="Lite" weight="400"><span style={{ color: 'gold' }}>✦</span>  &nbsp; Revenue focus sales engine. <br /><span style={{ color: 'wheat' }}>✦</span> &nbsp; 100% Done for you outbound. <br /><span style={{ color: 'pink' }}>✦</span> &nbsp; Pay when you get paid</Text>
                    <br /> <br />
                    <Container className="Hero-Text-Buttons" color="Transparent">
                        <Button size="Large" rounded="Round">
                            <a
                                style={{ color: "white", textDecoration: "none" }}
                                href="https://cal.com/samisher/demo"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Launch Campaign
                            </a>

                        </Button>

                    </Container>

                </Container>
            </Container>
            
            <Process />
            {/* <Statistics/> */}
        </Container>
    );
};

export default Hero;
