'use client'
import Text from "../../../Design/Texts/Text"
import { getSanityClient } from "../../sanity/client"
import { postsQuery } from "../../sanity/queries"
import FeaturedPost from "./FeaturedPost"
import PostCardItem from "./PostCardItem"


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


const Blogs = () => {
    const client = getSanityClient()
    const posts = client ? client.fetch<PostCard[]>(postsQuery) : []
    const [featured, ...rest] = posts
    return (
        <section className="Blogs">
            <header className="blogs-intro">
                <Text font='Geist' textType='H4' >Sales framework <br /> and playbooks</Text>
            </header>

            {posts.length === 0 ? (
                <p className="blogs-empty">
                    No posts yet. Publish your first post in the Sanity studio at /studio.
                </p>
            ) : (
                <div className="blogs-content">
                    <FeaturedPost post={featured} />
                    {/* {featured && <FeaturedPost post={featured} />} */}
                    {rest.length > 0 && (
                        <div className="blogs-grid">
                            {rest.map((post: PostCard) => (
                                <PostCardItem key={post._id} post={post} />
                            ))}
                        </div>
                    )}
                </div>
            )}
        </section>
    )
}

export default Blogs