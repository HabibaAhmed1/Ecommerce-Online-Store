
import { Navigate, Outlet, useOutletContext } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import LoadingPage from "../pages/LoadingPage";
const ProtectedRoutes = () => {
  const { isAuthenticated, loading } = useAuth();

  // Receive context from AppLayout
  const outletContext = useOutletContext();

  // Wait until authentication check is completed
  if (loading) {
    return (
      <LoadingPage variant="inline" size="md" className="min-h-[320px]" />
    );
  }

  // Redirect unauthenticated users to login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Allow authenticated users to access protected pages
  // and preserve the parent Outlet context
  return <Outlet context={outletContext} />;
};

export default ProtectedRoutes;
