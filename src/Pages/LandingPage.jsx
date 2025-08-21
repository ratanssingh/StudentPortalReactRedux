import { useNavigate } from "react-router-dom";

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h1>Welcome to the Student Portal</h1>
      <p>Your one-stop solution for managing student information.</p>
      <button className="btn" onClick={() => navigate("/login")}>
        Login to Continue
      </button>
    </div>
  );
}

export default LandingPage;