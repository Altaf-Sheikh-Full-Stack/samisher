import { urlFor } from "../../../sanity/helpers"


const FALLBACK_IMAGE = 'https://samisher.com/S.svg'

interface PostCard {
    _id: string
    title: string
    slug: string
    excerpt?: string
    publishedAt: string
    readingTime?: number
    mainImage?: { alt?: string; assetId?: string }
    categories?: { title: string; slug: string }[]
    author?: {
        name?: string
        role?: string
        picture?: { alt?: string; assetId?: string }
    }
}

const PostImage = ({ post, width, height, }: { post: PostCard, width: number, height: number }) => {
    return (
        <img
            src={post.mainImage?.assetId ? urlFor(post.mainImage.assetId, width, height) : FALLBACK_IMAGE}
            alt={post.mainImage?.alt || post.title}
            loading="lazy"
            width={width}
            height={height}
        />
    )
}



export default PostImage