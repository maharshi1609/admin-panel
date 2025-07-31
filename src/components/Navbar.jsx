import { useState, useRef, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSignOutAlt, faBars } from "@fortawesome/free-solid-svg-icons";
import { useNavigate, useLocation } from "react-router-dom";

const userName = "Admin User";
const initials =
  userName.charAt(0).toUpperCase() +
  userName.charAt(userName.lastIndexOf(" ") + 1).toUpperCase();

const Navbar = ({ onToggleSidebar }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    navigate("/login");
  };

  const getPageTitle = (pathname) => {
    const titles = {
      "/dashboard": "Dashboard",
      "/users": "Users",
    };
    return titles[pathname] || "Admin Panel";
  };

  return (
    <div className="bg-[#111827] shadow-md border-b border-gray-700 px-4 py-4 flex justify-between items-center rounded-xl md:ml-5 md:mr-5 mt-4">
      <div className="md:hidden">
        <button onClick={onToggleSidebar} className="text-white text-2xl">
          <FontAwesomeIcon icon={faBars} />
        </button>
      </div>

      <h1 className="text-2xl md:text-3xl font-bold text-white tracking-wide drop-shadow-sm">
        {getPageTitle(location.pathname)}
      </h1>

      <div className="relative" ref={dropdownRef}>
        <div
          onClick={() => setDropdownOpen((prev) => !prev)}
          className="w-12 h-12 rounded-full flex items-center justify-center bg-gradient-to-br from-gray-700 via-gray-600 to-gray-800 text-white font-extrabold text-xl shadow-md cursor-pointer hover:scale-105 transition-transform duration-300"
          title={userName}
        >
          {initials}
        </div>

        {dropdownOpen && (
          <div className="absolute right-0 mt-3 w-40 bg-[#1f2937] text-white rounded-lg shadow-xl z-50 border border-gray-700 animate-fade-in">
            <button
              className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-700 transition-all rounded-md cursor-pointer"
              onClick={handleLogout}
            >
              <FontAwesomeIcon
                icon={faSignOutAlt}
                className="text-lg text-gray-300"
              />
              <span className="text-sm font-medium">Logout</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
