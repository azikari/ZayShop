import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { FaRegEyeSlash } from "react-icons/fa";

const RegisterPage = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-4">
      <h1 className="text-3xl font-semibold mb-4 text-[#198754]">Register</h1>

      <form className="flex flex-col w-full max-w-sm gap-4">
        <input
          type="text"
          placeholder="Full Name"
          className="border px-3 py-2 rounded focus:outline-none"
        />
        <input
          type="email"
          placeholder="Email"
          className="border px-3 py-2 rounded focus:outline-none"
        />

        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            className="border px-3 py-2 rounded focus:outline-none w-full pr-12"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-black"
          >
            {showPassword ? (
              <FaRegEyeSlash size={22} />
            ) : (
              <MdOutlineRemoveRedEye size={22} />
            )}
          </button>
        </div>

        <button
          type="submit"
          className="bg-[#198754] text-white py-2 rounded transition"
        >
          Register
        </button>
      </form>

      <p className="mt-4 text-gray-500">
        Already have an account?{" "}
        <span
          className="text-[#198754] cursor-pointer underline hover:text-green-700"
          onClick={() => navigate("/login")}
        >
          Log In
        </span>
      </p>
    </div>
  );
};

export default RegisterPage;
