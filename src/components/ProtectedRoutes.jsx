
import { Navigate, Outlet, useOutletContext } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedRoutes = () => {
  const { isAuthenticated, loading } = useAuth();

  // Receive context from AppLayout
  const outletContext = useOutletContext();

  // Wait until authentication check is completed
  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-slate-500">Loading...</p>
      </div>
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
