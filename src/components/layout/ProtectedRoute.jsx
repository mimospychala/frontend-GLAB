import { Navigate } from "react-router-dom";
import { useSession } from "../../api/session";

export default function ProtectedRoute({ children }) {
  const session = useSession();
  if (!session?.token) return <Navigate to="/login" replace />;
  return children;
}
