
import { useEffect, useState } from "react";
import useAuth from "../hooks/useAuth";
import api from "../services/api";

function Profile() {
    const { user } = useAuth();

    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await api.get("/users/me");
                setProfile(response.data);
            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Unable to load profile."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    if (!user) {
        return <p>Please login to view your profile.</p>;
    }

    if (loading) {
        return <p>Loading profile...</p>;
    }

    return (
        <div className="profile-container">
            <h1>Profile</h1>

            {error && <p className="error-message">{error}</p>}

            {profile && (
                <div className="profile-card">
                    <h2>{profile.name}</h2>

                    <p>{profile.email}</p>

                    {profile.avatar && (
                        <img
                            src={profile.avatar}
                            alt="Profile"
                            width="100"
                        />
                    )}

                    <p>Total Posts: {profile.postCount}</p>
                </div>
            )}
        </div>
    );
}

export default Profile;
