
import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

const API_URL = "http://localhost:5000";

function Navbar({ theme, onToggleTheme }) {
    const navigate = useNavigate();

    const [user, setUser] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("user")) || null;
        } catch {
            return null;
        }
    });

    useEffect(() => {
        async function syncUser() {
            const token = localStorage.getItem("token");

            if (!token) {
                setUser(null);
                return;
            }

            try {
                const response = await fetch(`${API_URL}/api/profile`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                if (!response.ok) {
                    setUser(null);
                    return;
                }

                const data = await response.json();
                setUser(data.user);
                localStorage.setItem("user", JSON.stringify(data.user));
            } catch (error) {
                console.error("Navbar profile error:", error);
            }
        }

        syncUser();
        window.addEventListener("authChanged", syncUser);

        return () => {
            window.removeEventListener("authChanged", syncUser);
        };
    }, []);

    function handleLogout() {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
        navigate("/login");
    }

    return (
        <nav className="navbar">
            <NavLink to={user ? "/" : "/login"} end className="logo">
                Mini<span>Job</span>
            </NavLink>

            <div className="nav-links">
                {user && (
                    <>
                        {/* <NavLink to="/" end className="nav-link">
                            Latest Jobs
                        </NavLink> */}

                        {/* {user?.role === "admin" && (
                            <NavLink to="/add-job" className="nav-link">
                                Add a Job
                            </NavLink>
                        )} */}

                        {/* {user?.role === "admin" ? (
                              <NavLink to="/add-job" className="nav-link">
                                Add a Job
                            </NavLink>
                            
                        ) : (
                            <>
                               <NavLink to="/" end className="nav-link">
                            Latest Jobs
                        </NavLink>
                               <NavLink to="/my-applications" className="nav-link">
                            My Applications
                        </NavLink>
                            </>
                        )} */}



                        {user?.role === "admin" ? (
                            <>
                                <NavLink to="/add-job" className="nav-link">
                                Add a Job
                                </NavLink>
                                <NavLink to="/admin-applications" className="nav-link">Job Applications</NavLink>
                            </>
                        ) : (
                            <>
                                <NavLink to="/" end className="nav-link" >Latest Jobs</NavLink>
                                <NavLink to="/my-applications" className="nav-link">My Applications</NavLink>
                            </>
                        )}



                        {/* <NavLink to="/my-applications" className="nav-link">
                            My Applications
                        </NavLink> */}

                        <button
                            type="button"
                            className="theme-toggle"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </>
                )}

                {!user && (
                    <>
                        <NavLink to="/login" className="nav-link">
                            Login
                        </NavLink>

                        <NavLink to="/register" className="nav-link">
                            Register
                        </NavLink>
                    </>
                )}
            </div>

            <div className="navbar-actions">
                <button
                    type="button"
                    className="theme-toggle"
                    onClick={onToggleTheme}
                    aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
                >
                    {theme === "light" ? "🌙 Dark" : "☀️ Light"}
                </button>

                {user && (
                    <NavLink to="/profile" className="navbar-profile">
                        {user.profilePhoto ? (
                            <img
                                src={`${API_URL}${user.profilePhoto}`}
                                alt="My Profile"
                                className="navbar-avatar"
                            />
                        ) : (
                            <span className="navbar-avatar-placeholder">
                                {user.name?.charAt(0).toUpperCase()}
                            </span>
                        )}
                    </NavLink>
                )}
            </div>
        </nav>
    );
}

export default Navbar;