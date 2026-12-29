// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import { AuthProvider } from './context/auth_provider.jsx';
import ProtectedRoute from './components/protected_route.jsx';
import LoginPage from './pages/login_page.jsx';
import SignUpPage from './pages/sign_up_page.jsx';
import AppLayout from './components/AppLayout.jsx';
import DashboardPage from './pages/dashboard_page.jsx';
import ProfilePage from './pages/profile_page.jsx';
import TransactionsPage from "./pages/transactions_page.jsx";
import AnalyticsPage from "./pages/analytics_page.jsx";


function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Routes>
                    {/* Public standalone pages (no sidebar) */}
                    <Route path="/" element={<Navigate to="/dashboard" replace />} />
                    <Route path="/sign-in" element={<LoginPage />} />
                    <Route path="/sign-up" element={<SignUpPage />} />

                    {/* Protected routes: require authenticated session */}
                    <Route element={<ProtectedRoute />}>
                        {/* Layout wrapper: all children share the sidebar and render in <Outlet /> */}
                        <Route element={<AppLayout />}>
                            <Route path="/dashboard" element={<DashboardPage />} />
                            <Route path="/profile" element={<ProfilePage />} />
                            <Route path="/transactions" element={<TransactionsPage />} />
                            <Route path="/analytics" element={<AnalyticsPage />} />
                        </Route>
                    </Route>
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;