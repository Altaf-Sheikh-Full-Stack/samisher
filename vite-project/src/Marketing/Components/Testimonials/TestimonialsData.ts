import img from '../../../assets/Testimonials/Logo/Component 1.webp'
import img1 from '../../../assets/Testimonials/Logo/Component 2.webp'


import user from '../../../assets/Testimonials/User/troy-rudd-profile-web-1.jpg'
import user1 from '../../../assets/Testimonials/User/images.webp'

import outcome from '../../../assets/Testimonials/Outcome/component_4.webp'
import outcome1 from '../../../assets/Testimonials/Outcome/component_6.webp'


interface TestimonialsProps {
    tital:string
    logo:string
    highlight:[string, string]
    outcome:[string, string]
    thumbnail:string
    userImg:string
    role:string
    userName:string
    testimonials:string
}

const TestimonialsData: TestimonialsProps[] = [
    
   

    {
        tital:'Built a $1M sales pipeline in just two months through a fully managed outbound sales engine.',
        logo:img1,
        thumbnail:outcome,
        highlight:['$1M', '50+'],
        outcome:['Pipline generated', 'Meeting Booked'],
        userImg:user1,
        userName:'Robert Chvátal',
        testimonials:'Samisher has been a trusted partner in our growth. Their outbound expertise helped us build a $1M pipeline in just six months. Highly recommended.',
        role:'CEO - allwyn'
        
    },

     {
        tital:'Improved lead conversion by 94%, driving measurable revenue growth.',
        logo:img,
        thumbnail:outcome1,
        highlight:['1.9x', '-0.7x'],
        outcome:['Conversion', 'Cost'],
        userImg:user,
        userName:'W. Troy Rudd',
        testimonials:'Samisher has been instrumental in our sales success. Their strategic outbound approach improved our lead conversion by 42%, resulting in significant revenue growth.',
        role:'Founder and CEO - AECOM'
    },
]

export default TestimonialsData