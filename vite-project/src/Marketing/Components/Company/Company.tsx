import Text from "../../../Design/Texts/Text";
import CompanyData from "./CompanyData";
import "./Company.css";
import Container from "../../../Design/Container/Container";
import Image from "../../../Design/Img/Img";


const Company = () => {
    return (
        <Container className="Company">
            {CompanyData.map((value) => (
                <Container className="Company-Card" key={value.Data}>
                    <Container className="Company-Card-Info-Milestone">
                        <Container>
                            <Text font="Onest" weight="600" textType="H4" color="Black">{value.number[0]}</Text>
                            <Text  >{value.milestone[0]}</Text>
                        </Container>
                        <Container>
                            <Text font="Onest" weight="600" textType="H4" color="Black">{value.number[1]}</Text>
                            <Text >{value.milestone[1]}</Text>
                        </Container>
                    </Container>
                    <Text color="Black" weight="400" textType="H4">"{value.Data}"</Text>
                    <Container className="Company-Card-Info">



                        <Image width={100} lowRes={value.Img} highRes={value.Img} />
                        <Container className="Company-Card-Info-People">
                            <Image width={40} height={40} lowRes={value.people} highRes={value.people} />
                            <Container>
                                <Text color="Black">{value.Name}</Text>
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
