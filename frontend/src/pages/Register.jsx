import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import toast from "react-hot-toast";

import { motion } from "framer-motion";

import {
  Car,
  User,
  Mail,
  Lock,
  Phone,
  GraduationCap,
  UserPlus
} from "lucide-react";

function Register() {

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    college: ""
  });

  // HANDLE CHANGE
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // HANDLE REGISTER
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      setLoading(true);

      await API.post(
        "/register",
        formData
      );

      toast.success("Account Created Successfully");

      navigate("/login");

    } catch (error) {

      console.log(error);

      toast.error("Registration Failed");

    } finally {

      setLoading(false);
    }
  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 px-4 overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="absolute w-96 h-96 bg-purple-500/20 blur-3xl rounded-full top-10 left-10"></div>

      <div className="absolute w-96 h-96 bg-pink-500/20 blur-3xl rounded-full bottom-10 right-10"></div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-lg backdrop-blur-2xl bg-white/10 border border-white/10 rounded-3xl shadow-2xl p-8"
      >

        {/* HEADER */}
        <div className="text-center">

          <div className="flex justify-center items-center gap-3">

            <Car
              size={40}
              className="text-purple-400"
            />

            <h1 className="text-5xl font-black text-white">
              CampusRide
            </h1>

          </div>

          <p className="text-slate-300 mt-4 text-lg">
            Create your student ride account
          </p>

        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="mt-10 space-y-6"
        >

          {/* NAME */}
          <div className="relative">

            <User
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              onChange={handleChange}
              required
              className="w-full bg-white/10 border border-white/10 text-white placeholder-slate-400 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-purple-400 focus:scale-[1.01] transition-all duration-300"
            />

          </div>

          {/* EMAIL */}
          <div className="relative">

            <Mail
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              onChange={handleChange}
              required
              className="w-full bg-white/10 border border-white/10 text-white placeholder-slate-400 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-purple-400 focus:scale-[1.01] transition-all duration-300"
            />

          </div>

          {/* PASSWORD */}
          <div className="relative">

            <Lock
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="password"
              name="password"
              placeholder="Create Password"
              onChange={handleChange}
              required
              className="w-full bg-white/10 border border-white/10 text-white placeholder-slate-400 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-purple-400 focus:scale-[1.01] transition-all duration-300"
            />

          </div>

          {/* PHONE */}
          <div className="relative">

            <Phone
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              onChange={handleChange}
              required
              className="w-full bg-white/10 border border-white/10 text-white placeholder-slate-400 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-purple-400 focus:scale-[1.01] transition-all duration-300"
            />

          </div>

          {/* COLLEGE */}
          <div className="relative">

            <GraduationCap
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="text"
              name="college"
              placeholder="College Name"
              onChange={handleChange}
              required
              className="w-full bg-white/10 border border-white/10 text-white placeholder-slate-400 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-2 focus:ring-purple-400 focus:scale-[1.01] transition-all duration-300"
            />

          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full flex justify-center items-center gap-3 bg-purple-500 hover:bg-purple-600 transition-all duration-300 p-4 rounded-2xl font-bold text-lg shadow-lg text-white active:scale-95"
          >

            <UserPlus size={20} />

            {
              loading
                ? "Creating Account..."
                : "Create Account"
            }

          </button>

        </form>

        {/* LOGIN LINK */}
        <p className="text-center text-slate-300 mt-8">

          Already have an account?
          {" "}

          <Link
            to="/login"
            className="text-purple-400 font-bold hover:text-purple-300 transition"
          >
            Login
          </Link>

        </p>

      </motion.div>

    </div>
  );
}

export default Register;