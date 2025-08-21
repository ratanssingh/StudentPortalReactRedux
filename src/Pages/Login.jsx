import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault(); // Prevent form submission
    if (username.trim() !== "") {
      localStorage.setItem("token", username); // fake login
      navigate("/dashboard");
    }
  };

  return (
    <div className="container">
      <form onSubmit={handleLogin} className="card">
        <h2>Login</h2>
        <input
          className="form-input"
          type="text"
          placeholder="Enter any username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <br />
        <button className="btn" type="submit">
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;