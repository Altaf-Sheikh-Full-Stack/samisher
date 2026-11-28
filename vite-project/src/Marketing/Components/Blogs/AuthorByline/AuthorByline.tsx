import { urlFor } from "../../../sanity/helpers"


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

const AuthorByline = ({ post }: { post: PostCard }) => {
    const author = post.author
    if (!author?.name) return null
    const picture = author.picture?.assetId ? urlFor(author.picture.assetId, 64, 64) : null
    return (
        <div className="post-byline">
            {picture ? (
                <img src={picture} alt="" width={28} height={28} loading="lazy" />
            ) : (
                <span className="post-byline-fallback" aria-hidden="true">
                    {author.name.charAt(0)}
                </span>
            )}
            <span className="post-byline-name">{author.name}</span>
        </div>
    )
}

export default AuthorByline