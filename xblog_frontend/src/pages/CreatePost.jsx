
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

function CreatePost() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        content: "",
        tags: "",
        image: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");

        if (!formData.title.trim() || !formData.content.trim()) {
            setError("Title and content are required.");
            return;
        }

        try {
            setLoading(true);

            const postData = {
                title: formData.title.trim(),
                content: formData.content.trim(),

                tags: formData.tags
                    .split(",")
                    .map((tag) => tag.trim())
                    .filter(Boolean),

                image: formData.image.trim()
            };

            await api.post("/posts/", postData);

            // Navigate to dashboard after successful creation.
            navigate("/dashboard");

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to create post. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="create-post-container">

            <div className="create-post-card">

                <h1>Create Post</h1>

                {error && (
                    <p className="error-message">{error}</p>
                )}

                <form onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label htmlFor="title">Title</label>

                        <input
                            id="title"
                            type="text"
                            name="title"
                            placeholder="Enter post title"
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
                            placeholder="Write your post content..."
                            value={formData.content}
                            onChange={handleChange}
                            rows="7"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="tags">Tags</label>

                        <input
                            id="tags"
                            type="text"
                            name="tags"
                            placeholder="React, JavaScript, MERN"
                            value={formData.tags}
                            onChange={handleChange}
                        />

                        <small>
                            Separate multiple tags with commas.
                        </small>
                    </div>

                    <div className="form-group">
                        <label htmlFor="image">Image URL</label>

                        <input
                            id="image"
                            type="url"
                            name="image"
                            placeholder="Enter image URL (optional)"
                            value={formData.image}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-actions">

                        <button
                            type="submit"
                            disabled={loading}
                        >
                            {loading ? "Creating..." : "Create Post"}
                        </button>

                        <Link to="/dashboard">
                            Cancel
                        </Link>

                    </div>

                </form>
            </div>
        </div>
    );
}

export default CreatePost;
