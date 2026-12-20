
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="brand">
                    Blog App
                </Link>

                <div className="nav-links">
                    <Link to="/">Home</Link>

                    {user ? (
                        <>
                            <Link to="/profile">Profile</Link>
                            <Link to="/dashboard">Dashboard</Link>

                            {user.role === "admin" && (
                                <Link to="/admin">Admin</Link>
                            )}

                            <button
                                type="button"
                                onClick={handleLogout}
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login">Login</Link>
                            <Link to="/signup">Signup</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
