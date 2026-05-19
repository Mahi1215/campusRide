import { useEffect, useState } from "react";
import API from "../services/api";
import toast from "react-hot-toast";

import {
  Car,
  MapPin,
  Clock3,
  Users,
  Search,
  Plus,
  Trash2,
  LogOut,
  MessageCircle
} from "lucide-react";

import { motion } from "framer-motion";

function Dashboard() {

  const userId = Number(localStorage.getItem("user_id"));

  const [rides, setRides] = useState([]);
  const [matchedRides, setMatchedRides] = useState([]);

  const [loading, setLoading] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(null);

  const [searchData, setSearchData] = useState({
    source: "",
    destination: ""
  });

  const [formData, setFormData] = useState({
    user_id: localStorage.getItem("user_id"),
    source: "",
    destination: "",
    transport_type: "",
    seats: "",
    timing: ""
  });

  // FETCH RIDES
  const fetchRides = async () => {

    try {

      const response = await API.get("/rides");

      setRides(response.data);

    } catch (error) {

      console.log(error);
      toast.error("Failed to fetch rides");
    }
  };

  // FETCH MATCHED RIDES
  const fetchMatchedRides = async (source, destination) => {

    try {

      const response = await API.get(
        `/match-rides/${source}/${destination}`
      );

      setMatchedRides(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  useEffect(() => {

    fetchRides();

  }, []);

  // HANDLE FORM CHANGE
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // HANDLE SEARCH CHANGE
  const handleSearchChange = (e) => {

    setSearchData({
      ...searchData,
      [e.target.name]: e.target.value
    });
  };

  // CREATE RIDE
  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      setLoading(true);

      await API.post("/rides", formData);

      toast.success("Ride Created Successfully");

      fetchRides();

      setFormData({
        user_id: localStorage.getItem("user_id"),
        source: "",
        destination: "",
        transport_type: "",
        seats: "",
        timing: ""
      });

    } catch (error) {

      console.log(error);
      toast.error("Failed to create ride");

    } finally {

      setLoading(false);
    }
  };

  // SEARCH RIDES
  const handleSearch = async (e) => {

    e.preventDefault();

    try {

      setSearchLoading(true);

      const response = await API.get(
        `/match-rides/${searchData.source}/${searchData.destination}`
      );

      setMatchedRides(response.data);

      if (response.data.length === 0) {
        toast.error("No matching rides found");
      } else {
        toast.success("Matching rides found");
      }

    } catch (error) {

      console.log(error);
      toast.error("Search failed");

    } finally {

      setSearchLoading(false);
    }
  };

  // DELETE RIDE
  const handleDeleteRide = async (rideId) => {

    try {

      setDeleteLoading(rideId);

      await API.delete(
        `/rides/${rideId}?user_id=${userId}`
      );

      fetchRides();

      toast.success("Ride Deleted");

    } catch (error) {

      console.log(error);
      toast.error("Delete failed");

    } finally {

      setDeleteLoading(null);
    }
  };

  // LOGOUT
  const handleLogout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user_id");

    window.location.href = "/login";
  };

  return (

    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white">

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 backdrop-blur-2xl bg-white/[0.07] border-b border-white/10">

        <div className="flex justify-between items-center px-6 md:px-10 py-5">

          <div>

            <div className="flex items-center gap-3">

              <Car size={34} />

              <h1 className="text-3xl font-black tracking-wide">
                CampusRide
              </h1>

            </div>

            <p className="text-sm text-slate-300 mt-1">
              Smart Student Ride Sharing
            </p>

          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 transition-all duration-300 px-5 py-2 rounded-2xl font-semibold shadow-lg active:scale-95"
          >

            <LogOut size={18} />

            Logout

          </button>

        </div>

      </nav>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >

        <div className="px-6 py-10">

          {/* HERO */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 p-10 shadow-2xl">

            <div className="relative z-10">

              <h1 className="text-5xl md:text-6xl font-black leading-tight">

                Find Smart
                <br />
                College Rides

              </h1>

              <p className="mt-5 text-lg md:text-xl text-blue-100 max-w-2xl">

                Connect with students traveling on the same route.
                Save money, reduce traffic, and commute smarter.

              </p>

              <div className="flex gap-6 mt-8 flex-wrap">

                <div className="bg-white/20 backdrop-blur-md px-6 py-4 rounded-2xl">

                  <h2 className="text-3xl font-bold">
                    {rides.length}
                  </h2>

                  <p className="text-sm text-blue-100">
                    Total Rides
                  </p>

                </div>

                <div className="bg-white/20 backdrop-blur-md px-6 py-4 rounded-2xl">

                  <h2 className="text-3xl font-bold">
                    {matchedRides.length}
                  </h2>

                  <p className="text-sm text-blue-100">
                    Matched Rides
                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* SEARCH + CREATE */}
          <div className="grid lg:grid-cols-2 gap-8 mt-10">

            {/* SEARCH */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="backdrop-blur-xl bg-white/10 border border-white/10 rounded-3xl p-8 shadow-2xl"
            >

              <h2 className="text-3xl font-bold text-green-400 mb-6 flex items-center gap-3">

                <Search />

                Search Rides

              </h2>

              <form
                onSubmit={handleSearch}
                className="space-y-5"
              >

                <input
                  type="text"
                  name="source"
                  placeholder="Enter Source"
                  value={searchData.source}
                  onChange={handleSearchChange}
                  className="w-full bg-white/10 border border-white/10 rounded-2xl p-4 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-green-400 focus:scale-[1.01] transition-all duration-300"
                />

                <input
                  type="text"
                  name="destination"
                  placeholder="Enter Destination"
                  value={searchData.destination}
                  onChange={handleSearchChange}
                  className="w-full bg-white/10 border border-white/10 rounded-2xl p-4 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-green-400 focus:scale-[1.01] transition-all duration-300"
                />

                <button
                  type="submit"
                  disabled={searchLoading}
                  className="w-full bg-green-500 hover:bg-green-600 transition-all duration-300 p-4 rounded-2xl font-bold text-lg shadow-lg active:scale-95"
                >

                  {searchLoading
                    ? "Searching..."
                    : "Search Matching Rides"}

                </button>

              </form>

            </motion.div>

            {/* CREATE */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="backdrop-blur-xl bg-white/10 border border-white/10 rounded-3xl p-8 shadow-2xl"
            >

              <h2 className="text-3xl font-bold text-cyan-400 mb-6 flex items-center gap-3">

                <Plus />

                Create Ride

              </h2>

              <form
                onSubmit={handleSubmit}
                className="space-y-5"
              >

                <input
                  type="text"
                  name="source"
                  placeholder="Source"
                  value={formData.source}
                  onChange={handleChange}
                  className="w-full bg-white/10 border border-white/10 rounded-2xl p-4 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-cyan-400 focus:scale-[1.01] transition-all duration-300"
                />

                <input
                  type="text"
                  name="destination"
                  placeholder="Destination"
                  value={formData.destination}
                  onChange={handleChange}
                  className="w-full bg-white/10 border border-white/10 rounded-2xl p-4 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-cyan-400 focus:scale-[1.01] transition-all duration-300"
                />

                <input
                  type="text"
                  name="transport_type"
                  placeholder="Transport Type"
                  value={formData.transport_type}
                  onChange={handleChange}
                  className="w-full bg-white/10 border border-white/10 rounded-2xl p-4 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-cyan-400 focus:scale-[1.01] transition-all duration-300"
                />

                <input
                  type="number"
                  name="seats"
                  placeholder="Available Seats"
                  value={formData.seats}
                  onChange={handleChange}
                  className="w-full bg-white/10 border border-white/10 rounded-2xl p-4 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-cyan-400 focus:scale-[1.01] transition-all duration-300"
                />

                <input
                  type="text"
                  name="timing"
                  placeholder="Timing"
                  value={formData.timing}
                  onChange={handleChange}
                  className="w-full bg-white/10 border border-white/10 rounded-2xl p-4 placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-cyan-400 focus:scale-[1.01] transition-all duration-300"
                />

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-cyan-500 hover:bg-cyan-600 transition-all duration-300 p-4 rounded-2xl font-bold text-lg shadow-lg active:scale-95"
                >

                  {loading
                    ? "Creating Ride..."
                    : "Create Ride"}

                </button>

              </form>

            </motion.div>

          </div>

          {/* MATCHED RIDES */}
          {
            matchedRides.length > 0 && (

              <div className="mt-14">

                <h2 className="text-4xl font-black text-green-400 mb-8">
                  🎯 Matching Rides
                </h2>

                <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">

                  {matchedRides.map((ride) => (

                    <motion.div
                      key={ride.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                      className="backdrop-blur-xl bg-green-500/10 border border-green-400/20 rounded-3xl p-6 shadow-2xl hover:scale-[1.03] hover:shadow-green-500/20 transition-all duration-300"
                    >

                      <div className="flex justify-between items-center">

                        <span className="bg-green-500 text-xs px-3 py-1 rounded-full font-bold">
                          MATCHED
                        </span>

                        <div className="flex items-center gap-2 text-sm text-green-300">

                          <Users size={16} />

                          {ride.seats}

                        </div>

                      </div>

                      <h2 className="text-2xl font-black mt-5">

                        {ride.source}
                        {" "}
                        →
                        {" "}
                        {ride.destination}

                      </h2>

                      <div className="mt-5 space-y-3 text-slate-200">

                        <div className="flex items-center gap-2">

                          <Car size={16} />

                          {ride.transport_type}

                        </div>

                        <div className="flex items-center gap-2">

                          <Clock3 size={16} />

                          {ride.timing}

                        </div>

                      </div>

                      <a
                        href={`https://wa.me/${ride.phone}`}
                        target="_blank"
                        className="flex justify-center items-center gap-2 w-full mt-8 bg-green-500 hover:bg-green-600 transition-all duration-300 text-center p-3 rounded-2xl font-bold"
                      >

                        <MessageCircle size={18} />

                        Contact on WhatsApp

                      </a>

                    </motion.div>
                  ))}

                </div>

              </div>
            )
          }

          {/* ALL RIDES */}
          <div className="mt-16">

            <h2 className="text-4xl font-black mb-8">
              🚘 Available Rides
            </h2>

            {
              rides.length === 0 ? (

                <div className="text-center bg-white/10 border border-white/10 rounded-3xl p-16">

                  <Car
                    size={60}
                    className="mx-auto text-slate-400 mb-5"
                  />

                  <h2 className="text-3xl font-bold text-slate-300">
                    No Rides Available
                  </h2>

                  <p className="mt-3 text-slate-400">
                    Be the first student to create a ride 🚀
                  </p>

                </div>

              ) : (

                <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">

                  {rides.map((ride) => (

                    <motion.div
                      key={ride.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4 }}
                      className="backdrop-blur-xl bg-white/10 border border-white/10 rounded-3xl p-6 shadow-2xl hover:-translate-y-2 hover:shadow-cyan-500/20 transition-all duration-300"
                    >

                      <div className="flex justify-between items-center">

                        <span className="bg-cyan-500 text-xs px-3 py-1 rounded-full font-bold">
                          ACTIVE
                        </span>

                        <div className="flex items-center gap-2 text-sm text-slate-300">

                          <Users size={16} />

                          {ride.seats}

                        </div>

                      </div>

                      <h2 className="text-2xl font-black mt-5">

                        {ride.source}
                        {" "}
                        →
                        {" "}
                        {ride.destination}

                      </h2>

                      <div className="mt-5 space-y-3 text-slate-200">

                        <div className="flex items-center gap-2">

                          <Car size={16} />

                          {ride.transport_type}

                        </div>

                        <div className="flex items-center gap-2">

                          <Clock3 size={16} />

                          {ride.timing}

                        </div>

                      </div>

                      <div className="mt-8 space-y-3">

                        <a
                          href={`https://wa.me/${ride.phone}`}
                          target="_blank"
                          className="flex justify-center items-center gap-2 w-full bg-green-500 hover:bg-green-600 transition-all duration-300 text-center p-3 rounded-2xl font-bold"
                        >

                          <MessageCircle size={18} />

                          Contact on WhatsApp

                        </a>

                        {ride.user_id === userId && (

                          <button
                            onClick={() => handleDeleteRide(ride.id)}
                            className="flex justify-center items-center gap-2 w-full bg-red-500 hover:bg-red-600 transition-all duration-300 p-3 rounded-2xl font-bold active:scale-95"
                          >

                            <Trash2 size={18} />

                            {
                              deleteLoading === ride.id
                                ? "Deleting..."
                                : "Delete Ride"
                            }

                          </button>

                        )}

                      </div>

                    </motion.div>
                  ))}

                </div>
              )
            }

          </div>

          {/* FOOTER */}
          <footer className="mt-20 border-t border-white/10 py-8 text-center text-slate-400">

            <h2 className="text-xl font-bold text-white">
              CampusRide
            </h2>

            <p className="mt-2">
              Smart student ride sharing platform.
            </p>

            <p className="mt-4 text-sm">
              © 2026 CampusRide. Built with React + FastAPI.
            </p>

          </footer>

        </div>

      </motion.div>

    </div>
  );
}

export default Dashboard;