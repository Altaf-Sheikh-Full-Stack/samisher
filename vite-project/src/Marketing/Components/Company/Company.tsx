import { useRef } from "react";
import Text from "../../../Design/Texts/Text";
import CompanyData from "./CompanyData";
import "./Company.css";
import Container from "../../../Design/Container/Container";
import Image from "../../../Design/Img/Img";
import Button from "../../../Design/Button/Button";


const Company = () => {
    const companyListRef = useRef<HTMLDivElement>(null);

    const scrollCards = (direction: -1 | 1) => {
        const companyList = companyListRef.current;
        const firstCard = companyList?.querySelector<HTMLElement>(".Company-Card");

        if (!companyList || !firstCard) return;

        const gap = Number.parseFloat(window.getComputedStyle(companyList).columnGap) || 0;
        companyList.scrollBy({
            left: direction * (firstCard.getBoundingClientRect().width + gap),
            behavior: "smooth",
        });
    };

    return (
        <Container className="Company-Carousel">
            <div className="Company" ref={companyListRef}>
                {CompanyData.map((value) => (
                    <Container className="Company-Card" key={value.Data}>
                        <Container className="Company-Card-Info-Milestone">
                            <Container>
                                <Text font="Onest" weight="600" textType="H4" color="Black">{value.number[0]}</Text>
                                <Text>{value.milestone[0]}</Text>
                            </Container>
                            <Container>
                                <Text font="Onest" weight="600" textType="H4" color="Black">{value.number[1]}</Text>
                                <Text>{value.milestone[1]}</Text>
                            </Container>
                        </Container>
                        <Text color="Black" weight="400" textType="H4">"{value.Data}"</Text>
                        <Container className="Company-Card-Info">
                            {/* <Image width={100} lowRes={value.Img} highRes={value.Img} /> */}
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
            </div>
            <div className="Company-Controls" role="group" aria-label="Company stories controls">
                <Button
                    className="Company-Control"
                    type="button"
                    variant="Secondary"
                    size="Small"
                    dimOnHover={false}
                    aria-label="Scroll company stories left"
                    onClick={() => scrollCards(-1)}
                    style={{ width: 42, height: 42, padding: 0 }}
                >
                    <span aria-hidden="true">‹</span>
                </Button>
                <Button
                    className="Company-Control"
                    type="button"
                    variant="Secondary"
                    size="Small"
                    dimOnHover={false}
                    aria-label="Scroll company stories right"
                    onClick={() => scrollCards(1)}
                    style={{ width: 42, height: 42, padding: 0 }}
                >
                    <span aria-hidden="true">›</span>
                </Button>
            </div>
        </Container>
    );
};

export default Company;
