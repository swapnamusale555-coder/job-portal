import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="navbar">
      <h1>Job Portal</h1>

      <div>
        <Link to="/">Home</Link>
        <Link to="/add">Add Job</Link>
      </div>
    </div>
  );
}

export default Navbar;