// components/ProtectedRoute.tsx
import { Navigate, Outlet } from "react-router";

export default function ProtectedRoute() {
  const isAuthenticated = true;//!!localStorage.getItem("token");
 console.log(isAuthenticated)
  return isAuthenticated ? <Outlet /> : <Navigate to="/signin" />;
}