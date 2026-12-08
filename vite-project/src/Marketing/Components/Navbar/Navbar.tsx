import './Navbar.css'

import { useState } from 'react'
import Button from "../../../Design/Button/Button"
import Section from "../../../Design/Container/Section/Section"
import Box from '../../../Design/Container/Box/Box'
import Text from '../../../Design/Texts/Text'
import { NavLink } from "react-router";
// import ServicesMenu from './ServicesMenu'

import logo from '/A.svg'
import Image from '../../../Design/Img/Img'
import Container from '../../../Design/Container/Container'
import { getWorkOSSignUpUrl } from '../../pages/Auth/workos'



const Navbar = () => {
    const [mobileOpen, setMobileOpen] = useState(false)
    // const [mobileServices, setMobileServices] = useState(false)
    // const [activeService, setActiveService] = useState<number | null>(null)

    const startRegistration = () => {
        window.location.assign(getWorkOSSignUpUrl(window.location.origin))
    }

  
    return (
        <Container className="Navbar" color='White'  >

            <Box className='Navbar-Logo' >
                <NavLink to="/" end>
                    <Image highRes={logo} lowRes={logo} alt='Samisher logo' height={50} />
                </NavLink>

                <Box className='Navbar-Items'  >
                    
                    {/* <div className='Navbar-Services'>
                      
                        <button
                            type="button"
                            className='Navbar-ServicesTrigger'
                        >
                            
                            <Text color='Black' weight='400'>Compare to</Text>
                            <span className='Navbar-ServicesChevron' aria-hidden="true">⌄</span>
                        </button>
                        <ServicesMenu />
                    </div> */}
                    <NavLink to="/" className={({ isActive }) => isActive ? 'is-active' : ''}>
                        <Text color='Black' weight='400' >Home</Text>
                    </NavLink>
                    <NavLink to="/about/" className={({ isActive }) => isActive ? 'is-active' : ''}>
                        <Text color='Black' weight='400' >Customer success</Text>
                    </NavLink>

                    <NavLink to="/framework/" className={({ isActive }) => isActive ? 'is-active' : ''}>
                        <Text color='Black' weight='400'>Framework</Text>
                    </NavLink>
                    {/* <NavLink to="/career/" className={({ isActive }) => isActive ? 'is-active' : ''}>
                        <Text color='Black' weight='400'>Career</Text>
                    </NavLink> */}
                    <NavLink to="/pricing/" className={({ isActive }) => isActive ? 'is-active' : ''}>
                        <Text color='Black' weight='400'>Pricing</Text>
                    </NavLink>
                </Box>

            </Box>




            <Container className='Navbar-Mobile-Button-Container'>
                <Box className='Navbar-Buttons'  >
                    {/* <Button style={{}} size='Large' variant='Secondary'>Login</Button> */}
                   
                    <Button
                        className='Navbar-CreditOfferButton'
                        size='Large'
                        dimOnHover={false}
                        onClick={startRegistration}
                    >
                        <span>Grow Revenue</span>
                        <span className='Navbar-CreditOfferBadge'>$200 free credit</span>
                    </Button>
                    {/* <Button rounded='Round' size='Large'><a style={{ textDecoration: 'none' }} href="https://cal.com/samisher/demo" target="_blank" rel="noopener noreferrer">Book Demo</a></Button> */}
                </Box>

                <Box className={`Navbar-ButtonsMobile`}  >
                    <Button
                        className='Navbar-CreditOfferButton'
                        // size='Small'
                        dimOnHover={false}
                        onClick={startRegistration}
                    >
                        <span>Grow Revenue</span>
                        <span className='Navbar-CreditOfferBadge'>$200 free credit</span>
                    </Button>
                    {/* <Button style={{}} variant='Secondary'>Login</Button> */}
                    {/* <Button rounded='Round' ><a style={{ textDecoration: 'none' }} href="https://cal.com/samisher/demo" target="_blank" rel="noopener noreferrer">Book Demo</a></Button> */}
                </Box>
                <button
                    type="button"
                    className={`Navbar-MobileToggle ${mobileOpen ? 'is-open' : ''}`}
                    onClick={() => setMobileOpen((prev) => !prev)}
                    aria-label="Toggle navigation menu"
                    aria-expanded={mobileOpen}
                >
                    <span />
                    <span />
                    <span />
                </button>
            </Container>
            {mobileOpen && (
                <Section className='Navbar-MobileMenu' variant='Transparent'>
                    {/* <div className="Navbar-MobileGroup">
                        <button
                            type="button"
                            className={`Navbar-MobileServiceHead ${mobileServices ? 'is-open' : ''}`}
                            onClick={() => setMobileServices((prev) => !prev)}
                        >
                            <Text color='Black'>Product</Text>
                            <span className='Navbar-MobileChevron' aria-hidden="true">⌄</span>
                        </button>

                        {mobileServices && (
                            <div className="Navbar-MobileServices">
                                {services.map((service) => (
                                    <div className="Navbar-MobileService" key={service.name}>
                                        <button
                                            type="button"
                                            className="Navbar-MobileServiceLabel"

                                        >
                                            <Text >{service.name}</Text>

                                        </button>

                                    </div>
                                ))}
                            </div>
                        )}
                    </div> */}

                    <NavLink to="/about/" onClick={() => setMobileOpen(false)}>
                        <Text color='Black' textType='H6'>Customer success</Text>
                    </NavLink>
                    <NavLink to="/framework/" onClick={() => setMobileOpen(false)}>
                        <Text color='Black' textType='H6'>Framework</Text>
                    </NavLink>
                    <NavLink to="/pricing/" onClick={() => setMobileOpen(false)}>
                        <Text color='Black' textType='H6'>Pricing</Text>
                    </NavLink>
                    {/* <button
                        type="button"
                        className="Navbar-MobileRegister"
                        onClick={() => {
                            setMobileOpen(false)
                            startRegistration()
                        }}
                    >
                        <Text color='Black'>Register</Text>
                    </button> */}
                </Section>
            )}

        </Container>
    )
}

export default Navbar
