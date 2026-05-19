import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";
import toast from "react-hot-toast";

import { motion } from "framer-motion";

import {
  Car,
  Mail,
  Lock,
  LogIn
} from "lucide-react";

function Login() {

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  // HANDLE CHANGE
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // HANDLE LOGIN
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      setLoading(true);

      const response = await API.post(
        "/login",
        formData
      );

      localStorage.setItem(
        "token",
        response.data.access_token
      );

      localStorage.setItem(
        "user_id",
        response.data.user_id
      );

      toast.success("Login Successful");

      navigate("/dashboard");

    } catch (error) {

      console.log(error);

      toast.error("Invalid Email or Password");

    } finally {

      setLoading(false);
    }
  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 px-4 overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="absolute w-96 h-96 bg-cyan-500/20 blur-3xl rounded-full top-10 left-10"></div>

      <div className="absolute w-96 h-96 bg-indigo-500/20 blur-3xl rounded-full bottom-10 right-10"></div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-md backdrop-blur-2xl bg-white/10 border border-white/10 rounded-3xl shadow-2xl p-8"
      >

        {/* HEADER */}
        <div className="text-center">

          <div className="flex justify-center items-center gap-3">

            <Car
              size={40}
              className="text-cyan-400"
            />

            <h1 className="text-5xl font-black text-white">
              CampusRide
            </h1>

          </div>

          <p className="text-slate-300 mt-4 text-lg">
            Smart Student Ride Sharing
          </p>

        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="mt-10 space-y-6"
        >

          {/* EMAIL */}
          <div>

            <label className="text-slate-300 text-sm">
              Email
            </label>

            <div className="relative mt-2">

              <Mail
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                onChange={handleChange}
                required
                className="w-full bg-white/10 border border-white/10 text-white placeholder-slate-400 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-cyan-400 focus:scale-[1.01] transition-all duration-300"
              />

            </div>

          </div>

          {/* PASSWORD */}
          <div>

            <label className="text-slate-300 text-sm">
              Password
            </label>

            <div className="relative mt-2">

              <Lock
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                onChange={handleChange}
                required
                className="w-full bg-white/10 border border-white/10 text-white placeholder-slate-400 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-cyan-400 focus:scale-[1.01] transition-all duration-300"
              />

            </div>

          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full flex justify-center items-center gap-3 bg-cyan-500 hover:bg-cyan-600 transition-all duration-300 p-4 rounded-2xl font-bold text-lg shadow-lg text-white active:scale-95"
          >

            <LogIn size={20} />

            {
              loading
                ? "Logging In..."
                : "Login"
            }

          </button>

        </form>

        {/* REGISTER LINK */}
        <p className="text-center text-slate-300 mt-8">

          New user?
          {" "}

          <Link
            to="/register"
            className="text-cyan-400 font-bold hover:text-cyan-300 transition"
          >
            Register
          </Link>

        </p>

      </motion.div>

    </div>
  );
}

export default Login;