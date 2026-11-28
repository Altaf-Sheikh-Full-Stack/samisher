import { Link } from "react-router"
import PostImage from "../PostImage/PostImage"
import Text from "../../../../Design/Texts/Text"
import PostMeta from "../PostMeta/PostMeta"
import AuthorByline from "../AuthorByline/AuthorByline"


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

const FeaturedPost = ({ post }: { post: PostCard }) => {
    return (
        <Link to={`/framework/${post.slug}/`} className="featured">
            <div className="featured-media">
                <PostImage post={post} width={960} height={640} />
            </div>
            <div className="featured-body">
                <Text textType='H3' font='Geist' color='Black' weight='500'>{post.title}</Text>
                {post.excerpt && <Text textType="H6" >{post.excerpt}</Text>}
                <PostMeta post={post} />
                <AuthorByline post={post} />
            </div>
        </Link>
    )
}

export default FeaturedPost