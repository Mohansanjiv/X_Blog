function PostCard({ post }) {
    return (
        <div className="post-card">

            <h2>{post.title}</h2>

            <p>{post.content}</p>

            <div className="post-tags">
                {post.tags?.map((tag, index) => (
                    <span key={`${tag}-${index}`}>
                        #{tag}
                    </span>
                ))}
            </div>

            <div className="post-author">
                <span>
                    Author: {post.author?.name || "Unknown"}
                </span>
            </div>

        </div>
    );
}

export default PostCard;