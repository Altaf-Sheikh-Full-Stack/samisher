// import Banner from '../../Components/Banner/Banner.tsx';
import Company from '../../Components/Company/Company.tsx';
import CTA from '../../Components/CTA/CTA.tsx';
import FAQ from '../../Components/FAQ/FAQ.tsx';
import Footer from '../../Components/Footer/Footer';
import Hero from '../../Components/Hero/Hero';
import Meeting from '../../Components/Meeting/Meeting';
import Navbar from '../../Components/Navbar/Navbar';
import Showcase from '../../Components/Showcase/Showcase.tsx';
// import Price from '../../Components/Price/Price.tsx';

import './Home.css'



const HomeLayout = () => {
    return (
        <div className="HomeLayout">
                <Navbar />
                <Hero />
                <Showcase/>
                <Company />
                {/* <Price /> */}
                <CTA/>
                <Meeting />
                <FAQ />
                <Footer />
        </div>
    );
}

export default HomeLayout;