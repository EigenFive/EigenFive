import { Routes, Route, Navigate } from "react-router-dom";
import "./styles.css";
import { AuthProvider } from "./AuthContext";
import { AppStateProvider } from "./AppState";
import { AdminStateProvider } from "./AdminState";
import RequireRole from "./components/RequireRole";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import AdminReview from "./pages/AdminReview";
import Start from "./pages/Start";
import Upload from "./pages/Upload";
import Interview from "./pages/Interview";
import Review from "./pages/Review";
import Result from "./pages/Result";
import Home from "./pages/Home";
import ApiTest from "./pages/ApiTest";

export default function App() {
  return (
    <AuthProvider>
      <AppStateProvider>
        <AdminStateProvider>
          <Routes>
            <Route path="/login" element={<Login />} />

            <Route element={<RequireRole role="applicant" />}>
              <Route element={<Layout />}>
                <Route path="/" element={<Start />} />
                <Route path="/upload" element={<Upload />} />
                <Route path="/interview" element={<Interview />} />
                <Route path="/review" element={<Review />} />
                <Route path="/result" element={<Result />} />
                <Route path="/home" element={<Home />} />
                <Route path="/api-test" element={<ApiTest />} />
              </Route>
            </Route>

            <Route element={<RequireRole role="admin" />}>
              <Route path="/admin" element={<Admin />} />
              <Route path="/admin/applications/:id" element={<AdminReview />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AdminStateProvider>
      </AppStateProvider>
    </AuthProvider>
  );
}