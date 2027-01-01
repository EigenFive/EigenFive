import { Routes, Route, Navigate } from "react-router-dom";
import "./styles.css";
import { AuthProvider } from "./AuthContext";
import { AppStateProvider } from "./AppState";
import { AdminStateProvider } from "./AdminState";
import { SubscriptionProvider } from "./SubscriptionState";
import RequireRole from "./components/RequireRole";
import Layout from "./components/Layout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Admin from "./pages/Admin";
import AdminReview from "./pages/AdminReview";
import Start from "./pages/Start";
import Interview from "./pages/Interview";
import Checklist from "./pages/Checklist";
import Passport from "./pages/Passport";
import Application from "./pages/Application";
import Documents from "./pages/Documents";
import Review from "./pages/Review";
import Payment from "./pages/Payment";
import Result from "./pages/Result";
import Home from "./pages/Home";
import Subscription from "./pages/Subscription";
import ApiTest from "./pages/ApiTest";

export default function App() {
  return (
    <AuthProvider>
      <AppStateProvider>
        <AdminStateProvider>
          <SubscriptionProvider>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              <Route element={<RequireRole role="applicant" />}>
                <Route element={<Layout />}>
                  <Route path="/" element={<Start />} />
                  <Route path="/interview" element={<Interview />} />
                  <Route path="/checklist" element={<Checklist />} />
                  <Route path="/passport" element={<Passport />} />
                  <Route path="/application" element={<Application />} />
                  <Route path="/documents" element={<Documents />} />
                  <Route path="/review" element={<Review />} />
                  <Route path="/payment" element={<Payment />} />
                  <Route path="/result" element={<Result />} />
                  <Route path="/home" element={<Home />} />
                  <Route path="/subscription" element={<Subscription />} />
                  <Route path="/api-test" element={<ApiTest />} />
                </Route>
              </Route>

              <Route element={<RequireRole role="admin" />}>
                <Route path="/admin" element={<Admin />} />
                <Route path="/admin/applications/:id" element={<AdminReview />} />
              </Route>

              <Route path="*" element={<Navigate to="/home" replace />} />
            </Routes>
          </SubscriptionProvider>
        </AdminStateProvider>
      </AppStateProvider>
    </AuthProvider>
  );
}