
import './Blogs.css'
import Framework from '../../Layout/Framework/Framework'


const FALLBACK_IMAGE = 'https://samisher.com/S.svg'



export function meta() {
  const title = 'Blog — B2B Sales Playbooks & Growth Guides | Samisher'
  const description =
    'Practical guides for outbound sales, better meetings, qualified leads, and pipeline growth. Learn how to focus on meetings that convert.'

  return [
    { title },
    { name: 'description', content: description },
    { tagName: 'link', rel: 'canonical', href: 'https://samisher.com/framework/' },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://samisher.com/framework/' },
    { property: 'og:site_name', content: 'Samisher' },
    { property: 'og:image', content: FALLBACK_IMAGE },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description },
    { name: 'twitter:image', content: FALLBACK_IMAGE },
  ]
}

export default function Blogs() {
  return (
    <>
     <Framework />
    </>
  )
}
