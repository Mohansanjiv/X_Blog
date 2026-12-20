
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import useAuth from "../hooks/useAuth";

function Signup() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        console.log("SIGNUP SUBMIT CLICKED");

        setError("");
        setLoading(true);

        try {
            const registerResponse = await api.post("/auth/register", formData);
            console.log("REGISTER RESPONSE:", registerResponse.data);

            const response = await api.post("/auth/login", {
                email: formData.email,
                password: formData.password,
            });

            console.log("LOGIN RESPONSE:", response.data);

            const { token, user } = response.data;

            login(user, token);

            console.log("LOCAL STORAGE:", localStorage.getItem("token"));

            navigate("/");
        } catch (err) {
            console.error("SIGNUP ERROR:", err);
            setError(err.response?.data?.message || "Signup failed.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <form className="auth-form" onSubmit={handleSubmit}>
                <h1>Signup</h1>

                {error && <p className="error-message">{error}</p>}

                <label htmlFor="name">Name</label>
                <input
                    id="name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <label htmlFor="email">Email</label>
                <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <label htmlFor="password">Password</label>
                <input
                    id="password"
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Signing up..." : "Signup"}
                </button>

                <button type="button" className="google-button">
                    Sign Up with Google
                </button>

                <p>
                    Already have an account? <Link to="/login">Login</Link>
                </p>
            </form>
        </div>
    );
}

export default Signup;
