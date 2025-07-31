import { useNavigate } from "react-router-dom";
import { useState } from "react";
import bgImg from "../assets/images/bg_img.jpg";
import logo from "../assets/images/logo-ibid.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === "admin" && password === "admin") {
      if (rememberMe) {
        localStorage.setItem("rememberedUser", email);
      } else {
        localStorage.removeItem("rememberedUser");
      }
      navigate("/dashboard");
    } else {
      alert("Invalid Credentials");
    }
  };  

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center px-6"
      style={{ backgroundImage: `url(${bgImg})` }}
    >
      <div className="absolute inset-0 bg-white/0 backdrop-blur-sm z-0"></div>

      <div className="relative z-10 bg-white rounded-3xl shadow-2xl w-full max-w-5xl flex flex-col md:flex-row overflow-hidden text-black">
        <div className="w-full md:w-1/2 flex flex-col items-center justify-center p-8 pb-0">
          <img
            src={logo}
            alt="Logo"
            className="w-32 md:w-full max-w-xs object-contain"
          />

          <div className="h-[2px] bg-gray-700 w-2/3 mt-6 mb-6 md:hidden"></div>
        </div>

        <div
          className="hidden md:block bg-gray-700 mx-4 my-10"
          style={{ width: "3px", height: "500px" }}
        />

        <form
          onSubmit={handleLogin}
          className="w-full md:w-1/2 p-10 flex flex-col justify-center animate-fade-in pt-0"
          style={{ animation: "fade-in 0.8s ease" }}
        >
          <h2 className="text-4xl font-extrabold mb-6 text-gray-800 text-center">
            Welcome
          </h2>
          <p className="text-center text-gray-600 mb-8">
            Please login to Admin Dashboard
          </p>

          <div className="mb-5">
            <label className="block text-sm font-semibold mb-1 text-gray-700">
              Username
            </label>
            <input
              type="text"
              placeholder="Enter your username"
              className="w-full p-4 border border-blue-300 rounded-lg focus:outline-none focus:border-cyan-400 text-black"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold mb-1 text-gray-700">
              Password
            </label>
            <div className="relative">
              <input
                type={passwordVisible ? "text" : "password"}
                placeholder="Enter your password"
                className="w-full p-4 pr-10 border border-blue-300 rounded-lg focus:outline-none focus:border-cyan-400 text-black"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <span
                className="absolute top-1/2 right-3 transform -translate-y-1/2 cursor-pointer text-gray-500"
                onClick={() => setPasswordVisible(!passwordVisible)}
              >
                <FontAwesomeIcon icon={passwordVisible ? faEye : faEyeSlash} />
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between mb-6 text-sm text-gray-600">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="accent-cyan-500"
              />
              <span>Remember Me</span>
            </label>
            <a href="#" className="text-cyan-600 hover:underline">
              Forgot Password?
            </a>
          </div>

          <button className="bg-gradient-to-r from-cyan-400 to-blue-500 text-white w-full p-4 rounded-lg font-bold shadow hover:scale-105 transition-transform duration-200 cursor-pointer">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
