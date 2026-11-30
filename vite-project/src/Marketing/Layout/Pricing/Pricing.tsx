import CTA from "../../Components/CTA/CTA"
import Navbar from "../../Components/Navbar/Navbar"
// import Price from "../../Components/Price/Price"

// import Pricing from "../../Components/Pricing/Pricing"
import './Pricing.css'


const PricingLayout = () => {
    return (
        <div className="PricingLayout">
            <div>
                <Navbar />
            </div>
            <div>
                <CTA/>
          
            </div>
        </div>
    )
}

export default PricingLayout