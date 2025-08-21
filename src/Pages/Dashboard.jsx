import { NavLink, Outlet, useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="container">
      <h1>Dashboard</h1>
      <nav className="dashboard-nav">
        <NavLink to="profile">Profile</NavLink>
        <NavLink to="students">Students</NavLink>
        <button className="btn btn-logout" onClick={handleLogout}>
          Logout
        </button>
      </nav>
      <div className="card">
        <Outlet />
      </div>
    </div>
  );
}

export default Dashboard;