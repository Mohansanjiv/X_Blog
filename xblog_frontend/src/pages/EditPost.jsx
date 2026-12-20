
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function EditPost() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        content: "",
        tags: "",
        image: ""
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    // Fetch existing post
    useEffect(() => {
        const fetchPost = async () => {
            try {
                const response = await api.get(`/posts/${id}`);
                const post = response.data;

                setFormData({
                    title: post.title || "",
                    content: post.content || "",
                    tags: post.tags?.join(", ") || "",
                    image: post.image || ""
                });
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to fetch post."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchPost();
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // Update post
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!formData.title.trim() || !formData.content.trim()) {
            setError("Title and content are required.");
            return;
        }

        try {
            setSaving(true);

            const postData = {
                title: formData.title.trim(),
                content: formData.content.trim(),
                tags: formData.tags
                    .split(",")
                    .map((tag) => tag.trim())
                    .filter(Boolean),
                image: formData.image.trim()
            };

            await api.post(`/posts/${id}`, postData);

            navigate("/dashboard");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to update post."
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <p>Loading post...</p>;
    }

    return (
        <div className="create-post-container">
            <div className="create-post-card">
                <h1>Edit Post</h1>

                {error && (
                    <p className="error-message">{error}</p>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="title">Title</label>
                        <input
                            id="title"
                            name="title"
                            type="text"
                            value={formData.title}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="content">Content</label>
                        <textarea
                            id="content"
                            name="content"
                            rows="7"
                            value={formData.content}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="tags">Tags</label>
                        <input
                            id="tags"
                            name="tags"
                            type="text"
                            value={formData.tags}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="image">Image URL</label>
                        <input
                            id="image"
                            name="image"
                            type="url"
                            value={formData.image}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-actions">
                        <button type="submit" disabled={saving}>
                            {saving ? "Updating..." : "Update Post"}
                        </button>

                        <Link to="/dashboard">Cancel</Link>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default EditPost;
