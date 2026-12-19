import { Navigate } from "react-router-dom";
import AdminApplications from "./components/AdminApplications";
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Footer from "./components/Footer";
import RegisterPage from "./pages/RegisterPage";

import Navbar from "./components/Navbar";
import JobList from "./components/JobList";
import AddJobPage from "./pages/AddJobPage";
import MyApplicationsPage from "./pages/MyApplicationsPage";
import LoginPage from "./pages/LoginPage";
import ProtectedRoute from "./components/ProtectedRoute";
import ProfilePage from "./pages/ProfilePage";

import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";

import "./App.css";

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  const toggleTheme = () => {
    setTheme((currentTheme) => {
      const newTheme = currentTheme === "light" ? "dark" : "light";
      localStorage.setItem("theme", newTheme);
      return newTheme;
    });
  };

  return (
    <BrowserRouter>
      {/* =========== */}
      <div className={`app ${theme}`}>
        <Navbar theme={theme} onToggleTheme={toggleTheme} />

        <main>
          <Routes>

            {/* Public Routes: Login aur Register */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Protected Routes */}
            <Route element={<ProtectedRoute />}>
              <Route path="/" element={<JobList />} />
              <Route path="/add-job" element={<AddJobPage />} />
              <Route path="/my-applications" element={<MyApplicationsPage />} />
              <Route path="/profile" element={<ProfilePage />} />
            </Route>

            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/reset-password/:token" element={<ResetPasswordPage />} />

            <Route
              path="/admin-applications"
              element={
                JSON.parse(localStorage.getItem("user") || "null")?.role === "admin"
                  ? <AdminApplications />
                  : <Navigate to="/" replace />
              }
            />

          </Routes>
        </main>

        <Footer />
      </div>
      {/* =============== */}


    </BrowserRouter>
  );
}

export default App;
