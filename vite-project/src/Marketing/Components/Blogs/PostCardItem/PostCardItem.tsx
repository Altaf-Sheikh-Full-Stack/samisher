import { Link } from "react-router"
import PostImage from "../PostImage/PostImage"
import Container from "../../../../Design/Container/Container"
import Text from "../../../../Design/Texts/Text"
import './PostCardItem.css'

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
        <Container color="Transparent" className="blog-card">
            <Link to={`/framework/${post.slug}/`} className="blog-card-link">
                <Container color="Transparent" className="blog-card-media">
                    <PostImage post={post} width={800} height={500} />
                </Container>
                <Text textType="H6" >{post.title}</Text>
                {/* <PostMeta post={post} /> */}
            </Link>
        </Container>
    )
}

export default PostCardItem