import { useState } from "react";
import api from "../services/api";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {

  const navigate = useNavigate();

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [loading,setLoading] = useState(false);
  const [error,setError] = useState("");

  const login = async () => {

    try{

      setLoading(true);
      setError("");

      const res = await api.post("/auth/login",{
        email,
        password
      });

      const {token,user} = res.data;

      localStorage.setItem("token",token);
      localStorage.setItem("role",user.role);
      localStorage.setItem("userId",user.id);

      if(user.role === "ADMIN") navigate("/admin");
      if(user.role === "DOCTOR") navigate("/doctor");
      if(user.role === "PATIENT") navigate("/patient");

    }catch(err:any){
      setError("Invalid email or password");
    }

    setLoading(false);

  };

  return (

    <div className="min-h-screen flex">

      {/* Left Branding Section */}

      <div className="hidden md:flex w-1/2 bg-blue-600 text-white items-center justify-center flex-col p-12">

        <h1 className="text-4xl font-bold mb-4">
          Hospital Management System
        </h1>

        <p className="text-blue-100 text-lg text-center max-w-md">
          Manage doctors, patients, appointments, wards and medical
          records in one centralized healthcare platform.
        </p>

      </div>


      {/* Login Form */}

      <div className="flex w-full md:w-1/2 items-center justify-center bg-gray-50">

        <div className="bg-white p-10 rounded-xl shadow-lg w-[380px]">

          <h2 className="text-2xl font-semibold mb-6 text-center">
            Sign in to HMS
          </h2>

          {error && (
            <p className="text-red-500 text-sm mb-4 text-center">
              {error}
            </p>
          )}

          <div className="flex flex-col gap-4">

            <input
              className="border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Email"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
            />

            <input
              type="password"
              className="border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Password"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
            />

            <button
              className="bg-blue-600 hover:bg-blue-700 transition text-white p-2 rounded-md font-medium"
              onClick={login}
            >
              {loading ? "Logging in..." : "Login"}
            </button>

          </div>

          <div className="flex justify-between mt-5 text-sm">

            <Link
              to="/forgot-password"
              className="text-blue-600 hover:underline"
            >
              Forgot Password
            </Link>

            <Link
              to="/register"
              className="text-green-600 hover:underline"
            >
              Patient Register
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}