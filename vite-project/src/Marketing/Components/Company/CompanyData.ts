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
    Data: 'Generated 250+ bookings in six months and built a $1,000,000 sales pipeline.',
    Name: 'Sid Sijbrandij',
    Company: 'Founder & CEO, GitLab',
    people: people1,
    number:['250+','$100k'],
    milestone:['Meeting booked','Pipeline cleared']
  },
  {
    Img: img2,
    Data: 'Improved our lead conversion by 42% within three months—highly recommend.',
    Name: 'Howie Liu',
    Company: 'CEO of Airtable',
    people: people2,
    number:['250+','$100k'],
    milestone:['Meeting booked','Pipeline cleared']
  },
  {
    Img: img3,
    Data: 'Their team delivered consistent, measurable results for our campaigns.',
    Name: 'Frank Slootman',
    Company: 'CEO of Akamai',
    people: people3,
    number:['250+','$100k'],
    milestone:['Meeting booked','Pipeline cleared']
  },
  {
    Img: img4,
    Data: 'Reduced customer acquisition cost by 28% while increasing volume.',
    Name: 'Clay Smith',
    Company: 'CEO of Clay',
    people: people4,
    number:['250+','$100k'],
    milestone:['Meeting booked','Pipeline cleared']
  },
  {
    Img: img5,
    Data: 'Excellent collaboration and clear reporting—a reliable partner.',
    Name: 'David Kim',
    Company: 'Co-founder, PeakOps',
    people: people5,
    number:['250+','$100k'],
    milestone:['Meeting booked','Pipeline cleared']
  },
  {
    Img: img6,
    Data: 'Helped us scale from pilot to full rollout with strong ROI.',
    Name: 'Scott Wu',
    Company: 'CEO of Cognition',
    people: people6,
    number:['250+','$100k'],
    milestone:['Meeting booked','Pipeline cleared']
  },
  {
    Img: img7,
    Data: 'Thoughtful strategy and execution — delivered above expectations.',
    Name: 'Michael Truell',
    Company: 'CEO of Cursor',
    people: people7,
    number:['250+','$100k'],
    milestone:['Meeting booked','Pipeline cleared']
  },
  {
    Img: img8,
    Data: 'Reliable, data-driven approach that increased retention and LTV.',
    Name: 'Alex Bouaziz',
    Company: 'CEO of Deel',
    people: people8,
    number:['250+','$100k'],
    milestone:['Meeting booked','Pipeline cleared']
  },
]

export default CompanyData