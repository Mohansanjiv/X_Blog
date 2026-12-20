
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function Dashboard() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [deletingId, setDeletingId] = useState(null);

    const navigate = useNavigate();

    const fetchMyPosts = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/users/me/posts");
            setPosts(response.data);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to fetch your posts."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMyPosts();
    }, []);

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this post?"
        );

        if (!confirmDelete) return;

        try {
            setDeletingId(id);
            setError("");

            await api.delete(`/posts/${id}`);

            setPosts((previousPosts) =>
                previousPosts.filter((post) => post._id !== id)
            );
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to delete post."
            );
        } finally {
            setDeletingId(null);
        }
    };

    if (loading) {
        return <p>Loading dashboard...</p>;
    }

    return (
        <div className="dashboard-container">

            <div className="dashboard-header">
                <h1>My Posts</h1>

                <button
                    type="button"
                    onClick={() => navigate("/create")}
                >
                    + Create Post
                </button>
            </div>

            {error && (
                <div className="error-message">
                    <p>{error}</p>
                    <button onClick={fetchMyPosts}>
                        Retry
                    </button>
                </div>
            )}

            {posts.length === 0 ? (
                <p>No posts found.</p>
            ) : (
                <div className="dashboard-posts">
                    {posts.map((post) => (
                        <div
                            className="dashboard-post-card"
                            key={post._id}
                        >
                            <h2>{post.title}</h2>

                            <p>{post.content}</p>

                            {post.tags?.length > 0 && (
                                <div className="post-tags">
                                    {post.tags.map((tag, index) => (
                                        <span key={`${tag}-${index}`}>
                                            #{tag}{" "}
                                        </span>
                                    ))}
                                </div>
                            )}

                            <div className="dashboard-actions">
                                <Link to={`/posts/${post._id}`}>
                                    View
                                </Link>

                                <Link to={`/edit/${post._id}`}>
                                    Edit
                                </Link>

                                <button
                                    type="button"
                                    disabled={deletingId === post._id}
                                    onClick={() =>
                                        handleDelete(post._id)
                                    }
                                >
                                    {deletingId === post._id
                                        ? "Deleting..."
                                        : "Delete"}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Dashboard;
