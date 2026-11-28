import { Link } from "react-router"
import PostImage from "./PostImage"
import PostMeta from "./PostMeta"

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


const PostCardItem = ({ post }: { post: PostCard }) => {
    return (
        <article className="blog-card">
            <Link to={`/blogs/${post.slug}/`} className="blog-card-link">
                <div className="blog-card-media">
                    <PostImage post={post} width={800} height={500} />
                </div>
                <h3>{post.title}</h3>
                <PostMeta post={post} />
            </Link>
        </article>
    )
}

export default PostCardItem