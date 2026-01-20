import { NavLink } from "react-router-dom";

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    `px-4 py-2 rounded-md font-medium transition ${
      isActive ? "bg-red-600 text-white " : "bg-red-600 text-white"
    }`;

  return (
    <nav className="bg-white border-b border-red-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 bg-red-600 text-white flex items-center justify-center rounded-lg font-bold">
            ADP
          </div>
          <span className="text-xl font-bold text-red-600">AOA Demo Portal</span>
        </div>

        {/* Links */}
        <div className="flex gap-3">
          <NavLink to="/add-staff" className={linkClass}>
            Add Staff
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
