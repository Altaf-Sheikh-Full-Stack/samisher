// import find from '../../../assets/Process/SCOUT/Component 125.svg'
// import intent from '../../../assets/Process/SCOUT/Component 126.svg'
import verify from '../../../assets/Process/SCOUT/Component 127.png'

import Revenue from '../../../assets/Hero/Process/component_144 (1).webp'
import Outreach from '../../../assets/Hero/Process/component_143.webp'

import res from '../../../assets/Hero/Process/component_149.webp'


interface ProcessData {
    name: string
    title: string
    body: string
    point: string[]
    img: [string]
    alt: [string]
}



const ProcessData: ProcessData[] = [
    {
        name: 'Increase Revenue',
        title: 'Increase Revenue',
        body:'We help your business win more customers, close more deals, and build a predictable stream of revenue.',
        point: ['Win more deals', 'Grow MRR revenue', ],
        img: [res],
        alt: ['AI-powered lead generation workflow'],
    },



    // {
    //     name: 'Reduce cost',
    //     title: 'Capturer revenue from 100s of sources',
    //     body: ['dub', 'cub', 'sub8'],
    //     img: [Outreach],
    //     alt: ['AI-powered lead generation workflow'],
    // },
    // {
    //     name: 'Save Time',
    //     title: 'Scale to $1M/ Month',
    //     body: ['dub', 'cub', 'sub8'],
    //     img: [verify],
    //     alt: ['AI-powered lead generation workflow'],
    // },

    // {
    //     name: 'COLLECTOR',
    //     icon: scoutHigh,
    //     color: '#ef4444',
    //     background: 'linear-gradient(180deg, #fca5a5 0%, #f87171 28%, #dc2626 62%, #7f1d1d 100%)',
    //     title: 'From Zero to Qualified Leads Powered by AI',
    //     button: ['Find Prospect', 'Verify details', 'Find Intent', 'Execute Outreach'],
    //     high: [scoutHigh],
    //     low: [scoutLow],
    //     alt: ['AI-powered lead generation workflow'],
    // },

]

export default ProcessData
