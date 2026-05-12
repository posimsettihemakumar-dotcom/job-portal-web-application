import { Link, useNavigate } from "react-router-dom";
import "../css/sidebar.css";

function Sidebar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="sidebar">
      <h2 className="logo">Job Portal</h2>

      <Link to="/">Home</Link>
      <Link to="/applied">Applied Jobs</Link>
      <Link to="/about">About</Link>
      <Link to="/contact">Contact</Link>
      <Link to="/settings">Settings</Link>

      <button onClick={logout} className="logout">Logout</button>
    </div>
  );
}

export default Sidebar;