import { useEffect, useState } from "react"
import { getSanityClient } from "../../../sanity/client"
import { postsQuery } from "../../../sanity/queries"
import PostCardItem from "../PostCardItem/PostCardItem"
// import FeaturedPost from "./FeaturedPost/FeaturedPost"
import './Blogs.css'

export interface PostCard {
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
    const [posts, setPosts] = useState<PostCard[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(false)

    useEffect(() => {
        const client = getSanityClient()
        if (!client) {
            setLoading(false)
            return
        }

        let isMounted = true
        client.fetch<PostCard[]>(postsQuery).then((fetchedPosts) => {
            if (isMounted) setPosts(fetchedPosts)
        }).catch((fetchError: unknown) => {
            console.error("Failed to load blog posts:", fetchError)
            if (isMounted) setError(true)
        }).finally(() => {
            if (isMounted) setLoading(false)
        })

        return () => {
            isMounted = false
        }
    }, [])
    // const [featured, ...rest] = posts
    const [...rest] = posts
    return (
        <section className="Blogs">
            

            {loading ? (
                <p className="blogs-empty">Loading posts...</p>
            ) : error ? (
                <p className="blogs-empty">Unable to load posts right now. Please try again later.</p>
            ) : posts.length === 0 ? (
                <p className="blogs-empty">
                    No posts yet. Publish your first post in the Sanity studio at /studio.
                </p>
            ) : (
                <div className="blogs-content">
                    {/* <FeaturedPost post={featured} /> */}
                  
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