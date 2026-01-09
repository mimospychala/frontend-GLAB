import { Outlet } from "react-router";
import Navbar from "./NavBar";

export default function AppLayout() {
  return (
    <div className="min-vh-100 bg-light">
      <Navbar />
      <main className="container-fluid py-4 px-4">
        <Outlet />
      </main>
    </div>
  );
}
