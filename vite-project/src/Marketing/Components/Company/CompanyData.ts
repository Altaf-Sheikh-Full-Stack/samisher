import img1 from '../../../assets/Company/6gitlab.png'
import img2 from '../../../assets/Company/airtable.png'
import img3 from '../../../assets/Company/akamai.png'
import img4 from '../../../assets/Company/clay.png'
import img5 from '../../../assets/Company/clickup.png'
import img6 from '../../../assets/Company/cognition.svg'
import img7 from '../../../assets/Company/cursor.png'
import img8 from '../../../assets/Company/deel.png'

import people1 from '../../../assets/People/image 125.webp'
import people2 from '../../../assets/People/image 126.webp'
import people3 from '../../../assets/People/image 127.webp'
import people4 from '../../../assets/People/image 128.webp'
import people5 from '../../../assets/People/image 129.webp'
import people6 from '../../../assets/People/image 130.webp'
import people7 from '../../../assets/People/image 131.webp'
import people8 from '../../../assets/People/image 132.webp'

interface CompanyDataType {
  Img: string;
  Data: string;
  Name: string;
  Company: string;
  people: string;
  number:[string, string]
  milestone:[string, string]
}

const CompanyData: CompanyDataType[] = [
  {
    Img: img1,
    Data: 'Generated 250+ qualified bookings in six months, creating a $1M sales pipeline.',
    Name: 'Sid Sijbrandij',
    Company: 'Founder & CEO, GitLab',
    people: people1,
    number: ['250+', '$1M'],
    milestone: ['250 Leads Generated', 'Revenue Pipeline Built']
  },
  {
    Img: img2,
    Data: 'Increased lead conversion rates by 42% in just 90 days through smarter outreach.',
    Name: 'Howie Liu',
    Company: 'CEO, Airtable',
    people: people2,
    number: ['42%', '90 Days'],
    milestone: ['Conversion Improved', 'Sales Cycle Shortened']
  },
  {
    Img: img3,
    Data: 'Delivered 180+ qualified opportunities and improved campaign performance across channels.',
    Name: 'Frank Slootman',
    Company: 'CEO, Akamai',
    people: people3,
    number: ['180+', '3.5x'],
    milestone: ['Qualified Leads Delivered', 'Campaign ROI Increased']
  },
  {
    Img: img4,
    Data: 'Lowered customer acquisition costs by 28% while growing our monthly lead volume.',
    Name: 'Clay Smith',
    Company: 'CEO, Clay',
    people: people4,
    number: ['28%', '65%'],
    milestone: ['Acquisition Cost Reduced', 'Lead Volume Increased']
  },
  {
    Img: img5,
    Data: 'Built a predictable outbound engine that generated 75 enterprise opportunities.',
    Name: 'David Kim',
    Company: 'Co-founder, PeakOps',
    people: people5,
    number: ['75+', '12'],
    milestone: ['Enterprise Deals Sourced', 'Markets Expanded']
  },
  {
    Img: img6,
    Data: 'Helped us scale from a small pilot to a full rollout while achieving a 4.2x ROI.',
    Name: 'Scott Wu',
    Company: 'CEO, Cognition',
    people: people6,
    number: ['4.2x', '6 Months'],
    milestone: ['ROI Achieved', 'Full Rollout Completed']
  },
  {
    Img: img7,
    Data: 'Generated 120+ high-intent opportunities with a strategy that exceeded our growth targets.',
    Name: 'Michael Truell',
    Company: 'CEO, Cursor',
    people: people7,
    number: ['120+', '85%'],
    milestone: ['Opportunities Created', 'Target Achievement']
  },
  {
    Img: img8,
    Data: 'Improved customer retention by 31% and increased lifetime value through targeted campaigns.',
    Name: 'Alex Bouaziz',
    Company: 'CEO, Deel',
    people: people8,
    number: ['31%', '2.8x'],
    milestone: ['Retention Increased', 'Customer LTV Improved']
  }
]

export default CompanyData