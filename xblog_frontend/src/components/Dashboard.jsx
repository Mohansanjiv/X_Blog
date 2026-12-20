
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function Dashboard() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const navigate = useNavigate();


    useEffect(() => {
        const fetchMyPosts = async () => {
            try {
                setLoading(true);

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
        fetchMyPosts();
    }, []);

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this post?"
        );

        if (!confirmDelete) return;

        try {
            await api.delete(`/posts/${id}`);

            setPosts((previousPosts) =>
                previousPosts.filter((post) => post._id !== id)
            );
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to delete post."
            );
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

            {error && <p className="error-message">{error}</p>}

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

                            <div className="dashboard-actions">

                                <Link to={`/posts/${post._id}`}>
                                    View
                                </Link>

                                <Link to={`/edit/${post._id}`}>
                                    Edit
                                </Link>

                                <button
                                    type="button"
                                    onClick={() =>
                                        handleDelete(post._id)
                                    }
                                >
                                    Delete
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
