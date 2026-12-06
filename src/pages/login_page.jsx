import { Button, TextField } from "@mui/material";
import React, {useState} from "react";

const LoginPage = () => {
  const [formData, setFormData] = useState({
    userName: '',
    password: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };
    return (
    <div className="min-h-screen w-full flex items-center justify-center p-6 bg-gray-50">
      <div className="flex flex-col md:flex-row items-center w-full max-w-4xl bg-white shadow-lg rounded-xl overflow-hidden">
        
        {/* Left Side: Image container */}
        <div className="w-full md:w-1/2 h-72 md:h-96 flex items-center justify-center bg-[#FDF8F0] overflow-hidden p-4">
          <img
            src="/coin_jar.jpeg"
            alt="Coin Jar"
            className="w-full h-full object-contain"
          />
        </div>

        {/* Right Side: Form */}
        <div className="w-full md:w-1/2 p-8 flex flex-col items-center justify-center">
          <h1 className="text-3xl font-bold mb-6 text-orange-800 text-center italic">
            Welcome to Pennywise
          </h1>
          
          <div className="flex flex-row items-center justify-center">
            <input
                type="username"
                name="username"
                id="username"
                required
                placeholder="Username"
                value={formData.userName}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#f1a43a] focus:border-[#f1a43a]"
            />
          </div>

          <div className="flex flex-col gap-1 items-center mt-4">
            {/* Password */}
            <div>
              <input
                  type="password"
                  name="password"
                  id="password"
                  required
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#f1a43a] focus:border-[#f1a43a]"
              />
            </div>
            <label className="text-sm text-blue-500 hover:text-blue-700 hover:underline cursor-pointer items-start">
              Forget Password?
            </label>
          </div>

          {/* Submit Button */}
          <div className="pt-2 flex justify-center">
            <button
                type="submit"
                className="w-32 bg-[#ff8c00] hover:bg-[#e07b00] active:scale-95 text-white font-bold tracking-wider py-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#ff8c00] transition duration-150 text-sm"
            >
              SIGN UP
            </button>
          </div>
          {/* "or" Divider */}
          <div className="flex items-center justify-center my-4">
            <span className="text-xs text-gray-400 font-medium tracking-wide">or</span>
          </div>

          <div className="text-center">
            <a
                href="/sign-up"
                className="text-sm text-[#1b62cc] hover:underline font-semibold"
            >
              Signup
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}

export default LoginPage;