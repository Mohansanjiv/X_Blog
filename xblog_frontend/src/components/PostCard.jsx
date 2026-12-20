
import { Link } from "react-router-dom";

function PostCard({ post }) {
    return (
        <div className="post-card">
            <h2>
                <Link to={`/posts/${post._id}`}>
                    {post.title}
                </Link>
            </h2>

            <p>{post.content}</p>

            <div className="post-tags">
                {post.tags?.map((tag, index) => (
                    <span key={`${tag}-${index}`}>
                        #{tag}{" "}
                    </span>
                ))}
            </div>

            <div className="post-author">
                <span>
                    Author: {post.author?.name || "Unknown"}
                </span>
            </div>

            <Link to={`/posts/${post._id}`}>View Post</Link>
        </div>
    );
}

export default PostCard;
