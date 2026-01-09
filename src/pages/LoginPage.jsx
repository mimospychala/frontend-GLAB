import { useNavigate } from "react-router-dom";
import LoginForm from "../components/auth/LoginForm.jsx";

export default function LoginPage() {
  const navigate = useNavigate();

  return (
    <div className="figma-bg">
      <div className="container-fluid">
        <h1 className="figma-title">Log in</h1>

        <div className="d-flex justify-content-center">
          <div style={{ width: 340 }}>
            <div className="figma-card">
              <LoginForm
                onSuccess={() => navigate("/discover")}
                onGoRegister={() => navigate("/register")}
                onContinueWithoutLogin={() => navigate("/discover")}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
