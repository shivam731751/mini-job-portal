
import { useEffect, useState } from "react";

const API_URL = "http://localhost:5000";

function ProfilePage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        location: "",
        bio: "",
        skills: "",
        educationLevel: "",
        college: "",
        degree: "",
        passingYear: "",
    });

    const [profilePhoto, setProfilePhoto] = useState(null);
    const [resume, setResume] = useState(null);
    const [currentPhoto, setCurrentPhoto] = useState("");
    const [currentResume, setCurrentResume] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    // Fetch profile details
    useEffect(() => {
        async function fetchProfile() {
            try {
                const token = localStorage.getItem("token");

                const response = await fetch(`${API_URL}/api/profile`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Failed to load profile");
                }

                const user = data.user;

                setFormData({
                    name: user.name || "",
                    email: user.email || "",
                    phone: user.phone || "",
                    location: user.location || "",
                    bio: user.bio || "",
                    skills: user.skills?.join(", ") || "",
                    educationLevel: user.educationLevel || "",
                    college: user.college || "",
                    degree: user.degree || "",
                    passingYear: user.passingYear || "",
                });

                setCurrentPhoto(user.profilePhoto || "");
                setCurrentResume(user.resume || "");
            } catch (error) {
                setMessage(error.message);
            } finally {
                setLoading(false);
            }
        }

        fetchProfile();
    }, []);

    function handleChange(e) {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setMessage("");
        setSaving(true);

        try {
            const token = localStorage.getItem("token");
            const data = new FormData();

            Object.entries(formData).forEach(([key, value]) => {
                data.append(key, value);
            });

            if (profilePhoto) {
                data.append("profilePhoto", profilePhoto);
            }

            if (resume) {
                data.append("resume", resume);
            }

            const response = await fetch(`${API_URL}/api/profile`, {
                method: "PUT",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body: data,
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || "Profile update failed");
            }

            setCurrentPhoto(result.user.profilePhoto || "");
            setCurrentResume(result.user.resume || "");
            setProfilePhoto(null);
            setResume(null);

            // Update user data in localStorage
            localStorage.setItem("user", JSON.stringify(result.user));

            // Notify Navbar about updated profile photo
            window.dispatchEvent(new Event("authChanged"));

            setMessage("Profile updated successfully!");

            setMessage("Profile updated successfully!");
        } catch (error) {
            setMessage(error.message);
        } finally {
            setSaving(false);
        }
    }

    if (loading) {
        return <p>Loading profile...</p>;
    }

    return (
        <section className="page-container profile-page">
            <h1>My Profile</h1>
            <p>Manage your personal and professional information.</p>

            <form className="profile-form" onSubmit={handleSubmit}>
                <h2>Personal Information</h2>

                <label>Profile Photo</label>

                {currentPhoto && (
                    <img
                        src={`${API_URL}${currentPhoto}`}
                        alt="Profile"
                        className="profile-photo-preview"
                    />
                )}

                <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={(e) => setProfilePhoto(e.target.files[0] || null)}
                />

                <label>Full Name</label>
                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />

                <label>Email Address</label>
                <input
                    type="email"
                    value={formData.email}
                    disabled
                />

                <label>Phone Number</label>
                <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                />

                <label>Location</label>
                <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                />

                <label>About Me</label>
                <textarea
                    name="bio"
                    value={formData.bio}
                    onChange={handleChange}
                    rows="4"
                />

                <label>Skills (comma separated)</label>
                <input
                    type="text"
                    name="skills"
                    placeholder="React, JavaScript, Node.js"
                    value={formData.skills}
                    onChange={handleChange}
                />

                <h2>Education Details</h2>

                <label>Education Level</label>
                <select
                    name="educationLevel"
                    value={formData.educationLevel}
                    onChange={handleChange}
                >
                    <option value="">Select Education Level</option>
                    <option value="Undergraduate">Undergraduate</option>
                    <option value="Graduate">Graduate</option>
                    <option value="Postgraduate">Postgraduate</option>
                </select>

                <label>College / University</label>
                <input
                    type="text"
                    name="college"
                    value={formData.college}
                    onChange={handleChange}
                />

                <label>Course / Degree</label>
                <input
                    type="text"
                    name="degree"
                    placeholder="BCA, MCA, B.Tech, B.Sc"
                    value={formData.degree}
                    onChange={handleChange}
                />

                <label>Passing Year</label>
                <input
                    type="number"
                    name="passingYear"
                    min="1950"
                    max="2100"
                    value={formData.passingYear}
                    onChange={handleChange}
                />

                <h2>Resume</h2>

                {currentResume && (
                    <p>
                        <a
                            href={`${API_URL}${currentResume}`}
                            target="_blank"
                            rel="noreferrer"
                        >
                            View Current Resume
                        </a>
                    </p>
                )}

                <label>Upload Resume (PDF, DOC, DOCX)</label>
                <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => setResume(e.target.files[0] || null)}
                />

                <button type="submit" disabled={saving}>
                    {saving ? "Saving..." : "Save Changes"}
                </button>

                {message && <p role="status">{message}</p>}
            </form>
        </section>
    );
}

export default ProfilePage;
