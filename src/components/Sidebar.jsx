import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUsers,
  faSignOutAlt,
  faTimes,
  faHome,
} from "@fortawesome/free-solid-svg-icons";
import patternBg from "../assets/images/pattern_h.png";
import { useNavigate } from "react-router-dom";
import IBIDLOGO from "../assets/images/ibid_logo_svg.svg";

const Sidebar = ({ isOpen, onClose }) => {
  const navigate = useNavigate();

  const menuItems = [
    { icon: faHome, label: "Dashboard", path: "/dashboard" },
    { icon: faUsers, label: "Users", path: "/users" },
  ];

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <div
      className={`fixed md:static top-0 left-0 z-40 h-full w-64 bg-[#111827] text-gray-200 shadow-xl transform transition-transform duration-300 ease-in-out   
        ${isOpen ? "translate-x-0" : "-translate-x-full"} 
      md:translate-x-0`}
      style={{
        backgroundImage: `url(${patternBg})`,
        backgroundSize: "600px 600px",
        backgroundRepeat: "repeat",
        backgroundPosition: "center",
      }}
    >
      <div className="md:hidden flex justify-end p-4">
        <button onClick={onClose} className="text-gray-300 text-xl">
          <FontAwesomeIcon icon={faTimes} />
        </button>
      </div>

      <div className="flex flex-col h-full justify-between p-5">
        <div>
          <div className="flex justify-center mb-6">
            <img
              src={IBIDLOGO}
              alt="IBID Logo"
              className="h-14 w-auto object-contain"
            />
          </div>

          <hr className="border-gray-600 mb-6" />

          <ul className="space-y-3">
            {menuItems.map((item, idx) => (
              <li
                key={idx}
                className="group flex items-center gap-4 p-3 rounded-lg cursor-pointer transition-all duration-200 hover:bg-gray-700"
                onClick={() => {
                  navigate(item.path);
                  onClose();
                }}
              >
                <FontAwesomeIcon
                  icon={item.icon}
                  className="text-gray-300 text-lg group-hover:text-white"
                />
                <span className="text-gray-200 group-hover:text-white font-medium">
                  {item.label}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-6">
          <hr className="border-gray-700 mb-3" />
          <div
            className="flex items-center gap-4 p-3 rounded-lg cursor-pointer hover:bg-gray-700 transition-all duration-200"
            onClick={handleLogout}
          >
            <FontAwesomeIcon
              icon={faSignOutAlt}
              className="text-gray-300 text-lg"
            />
            <span className="text-gray-200 font-medium">Logout</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
