
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = ({ user, allowedRole }) => {
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role !== allowedRole) {
    return <h1>Unauthorized Access</h1>;
  }

  return <Outlet />;
};

export default ProtectedRoute;
