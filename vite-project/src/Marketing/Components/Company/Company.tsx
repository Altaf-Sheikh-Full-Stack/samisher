import Text from "../../../Design/Texts/Text";
import CompanyData from "./CompanyData";
import Box from "../../../Design/Container/Box/Box";
import "./Company.css";
import Container from "../../../Design/Container/Container";
import PeopleImage from "./People";
import Image from "../../../Design/Img/Img";


const Company = () => {
    return (
        <Container className="Company">
            {CompanyData.map((value) => (
                <Container className="Company-Card" key={value.Data}>
                    <Container className="Company-Card-Info-Milestone">
                        <Text font="Onest" weight="600" textType="H4" color="Brand">{value.milestone[0]}</Text>
                        <Text font="Onest" weight="600" textType="H4" color="Brand">{value.milestone[1]}</Text>
                    </Container>
                    <Text font="Geist" color="Black" weight="500" textType="H4">"{value.Data}"</Text>
                    <Container className="Company-Card-Info">



                        <Image width={100} lowRes={value.Img} highRes={value.Img} />
                        <Container className="Company-Card-Info-People">
                            <Image width={40} height={40} lowRes={value.people} highRes={value.people} />
                            <Container>
                                <Text>{value.Name}</Text>
                                <Text>{value.Company}</Text>
                            </Container>
                        </Container>
                    </Container>
                </Container>
            ))}
        </Container>
    );
};

export default Company;
