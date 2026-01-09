import { useNavigate } from "react-router-dom";
import RegisterForm from "../components/auth/RegisterForm.jsx";

export default function RegisterPage() {
  const navigate = useNavigate();

  return (
    <div className="figma-bg">
      <div className="container-fluid">
        <h1 className="figma-title">Create an account</h1>

        <div className="d-flex justify-content-center">
          <div style={{ width: 360 }}>
            <div className="figma-card">
              <RegisterForm onSuccess={() => navigate("/login")} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
