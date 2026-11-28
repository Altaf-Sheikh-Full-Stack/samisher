import { formatDate } from "../../../sanity/helpers"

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

const PostMeta = ({ post }: { post: PostCard }) => {

    const category = post.categories?.[0]?.title
  const readingTime =
    typeof post.readingTime === 'number' && post.readingTime > 0
      ? Math.max(post.readingTime, 1)
      : null


    return (
        <div className="post-meta">
            {category && (
                <>
                    <span>{category}</span>
                    <span aria-hidden="true">·</span>
                </>
            )}
            <time dateTime={new Date(post.publishedAt).toISOString()}>
                {formatDate(post.publishedAt)}
            </time>
            {readingTime && (
                <>
                    <span aria-hidden="true">·</span>
                    <span>{readingTime} min read</span>
                </>
            )}
        </div>
    )
}

export default PostMeta