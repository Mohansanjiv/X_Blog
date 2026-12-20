
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../services/api";
import useAuth from "../hooks/useAuth";

function ViewPost() {
    const { id } = useParams();
    const { user } = useAuth();

    const [post, setPost] = useState(null);
    const [comments, setComments] = useState([]);
    const [commentText, setCommentText] = useState("");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [commentLoading, setCommentLoading] = useState(false);
    const [likeLoading, setLikeLoading] = useState(false);

    // Fetch post details
    const fetchPost = async () => {
        try {
            setError("");
            const response = await api.get(`/posts/${id}`);
            setPost(response.data);
        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to fetch post."
            );
        } finally {
            setLoading(false);
        }
    };

    // Fetch comments
    const fetchComments = async () => {
        try {
            const response = await api.get(`/posts/${id}/comments`);
            setComments(response.data);
        } catch (err) {
            console.error("Unable to fetch comments:", err);
        }
    };

    useEffect(() => {
        setLoading(true);
        fetchPost();
        fetchComments();
    }, [id]);

    // Like / Unlike post
    const handleLike = async () => {
        if (!user) {
            setError("Please login to like this post.");
            return;
        }

        try {
            setLikeLoading(true);
            setError("");

            const response = await api.post(`/posts/${id}/like`);

            setPost((prev) => ({
                ...prev,
                totalLikes: response.data.totalLikes,
                likedByCurrentUser: !prev.likedByCurrentUser
            }));
        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to like post."
            );
        } finally {
            setLikeLoading(false);
        }
    };

    // Add comment
    const handleAddComment = async (e) => {
        e.preventDefault();

        if (!user) {
            setError("Please login to add a comment.");
            return;
        }

        if (!commentText.trim()) return;

        try {
            setCommentLoading(true);
            setError("");

            await api.post(`/posts/${id}/comments`, {
                text: commentText.trim()
            });

            setCommentText("");
            await fetchComments();
        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to add comment."
            );
        } finally {
            setCommentLoading(false);
        }
    };

    // Delete own comment
    const handleDeleteComment = async (commentId) => {
        try {
            setError("");

            await api.delete(`/comments/${commentId}`);

            setComments((prev) =>
                prev.filter((comment) => comment._id !== commentId)
            );
        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to delete comment."
            );
        }
    };

    // Check whether logged-in user owns a comment
    const isCommentOwner = (comment) => {
        const authorId =
            typeof comment.author === "object"
                ? comment.author?._id
                : comment.author;

        return user && authorId?.toString() === user._id?.toString();
    };

    if (loading) return <p>Loading post...</p>;

    if (error && !post) {
        return <p className="error-message">{error}</p>;
    }

    if (!post) return <p>Post not found.</p>;

    return (
        <div className="view-post-container">

            {error && <p className="error-message">{error}</p>}

            <article className="single-post-card">
                <h1>{post.title}</h1>

                <p className="post-author">
                    Author: {post.author?.name || "Unknown"}
                </p>

                {post.image && (
                    <img
                        src={post.image}
                        alt={post.title}
                        className="single-post-image"
                    />
                )}

                <div className="single-post-content">
                    {post.content}
                </div>

                <div className="post-tags">
                    {post.tags?.map((tag, index) => (
                        <span key={`${tag}-${index}`}>
                            #{tag}{" "}
                        </span>
                    ))}
                </div>

                <div className="post-like-section">
                    <button
                        type="button"
                        onClick={handleLike}
                        disabled={likeLoading}
                    >
                        {likeLoading
                            ? "Please wait..."
                            : post.likedByCurrentUser
                                ? "Unlike"
                                : "Like"}
                    </button>

                    <span>{post.totalLikes || 0} Likes</span>
                </div>
            </article>

            {/* Comments */}
            <section className="comments-section">
                <h2>Comments ({comments.length})</h2>

                {user ? (
                    <form onSubmit={handleAddComment}>
                        <textarea
                            placeholder="Write your comment..."
                            value={commentText}
                            onChange={(e) =>
                                setCommentText(e.target.value)
                            }
                            required
                        />

                        <button
                            type="submit"
                            disabled={commentLoading}
                        >
                            {commentLoading
                                ? "Posting..."
                                : "Add Comment"}
                        </button>
                    </form>
                ) : (
                    <p>
                        <Link to="/login">Login</Link> to add a comment.
                    </p>
                )}

                <div className="comments-list">
                    {comments.length === 0 ? (
                        <p>No comments yet.</p>
                    ) : (
                        comments.map((comment) => (
                            <div
                                className="comment-card"
                                key={comment._id}
                            >
                                <p>
                                    <strong>
                                        {comment.author?.name || "User"}
                                    </strong>
                                </p>

                                <p>{comment.text}</p>

                                {isCommentOwner(comment) && (
                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleDeleteComment(comment._id)
                                        }
                                    >
                                        Delete
                                    </button>
                                )}
                            </div>
                        ))
                    )}
                </div>
            </section>

            <Link to="/">Back to Home</Link>
        </div>
    );
}

export default ViewPost;
