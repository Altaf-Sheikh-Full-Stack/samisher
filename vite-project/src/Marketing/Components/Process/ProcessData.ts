import find from '../../../assets/Process/SCOUT/Component 125.svg'
import intent from '../../../assets/Process/SCOUT/Component 126.svg'
import verify from '../../../assets/Process/SCOUT/Component 127.png'
import Outreach from '../../../assets/Process/SCHEDULER/Component 128.svg'
import FollowUp from '../../../assets/Process/SCHEDULER/Component 129.svg'
import Meeting from '../../../assets/Process/SCHEDULER/Component 130.svg'
import icon1 from '../../../assets/Hero/Bot/Component 23.svg'
import icon2 from '../../../assets/Hero/Bot/Component 24.svg'




interface ProcessData {
    name: string
    title: string
    body: string
    img: [string]
    alt: [string]
}



const ProcessData: ProcessData[] = [
    {
        name: 'Revenue First approach',
        title: 'Revenue First approach',
        body: 'da',
        img: [intent],
        alt: ['AI-powered lead generation workflow'],
    },

    {
        name: 'Scale to $10M/ Month',
        title: 'Scale to $1M/ Month',
        body: 'da',
        img: [verify],
        alt: ['AI-powered lead generation workflow'],
    },

    {
        name: 'Multi-Channel Revenue',
        title: 'Multi-Channel Revenue',
        body: 'da',
        img: [find],
        alt: ['AI-powered lead generation workflow'],
    },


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
