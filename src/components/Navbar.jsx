import { useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  return (
    <div className="absolute top-0 left-0 w-full flex justify-between items-center px-12 py-8">

      {/* LOGO */}

      <h1
        onClick={() => navigate("/")}
        className="text-5xl font-bold text-purple-500 cursor-pointer"
      >
        Reclaim
      </h1>

      {/* NAV BUTTONS */}

      <div className="flex gap-5">

        <button
          onClick={() => navigate("/login")}
          className="border border-purple-500 px-8 py-3 rounded-2xl text-lg font-semibold hover:bg-purple-500/10 hover:scale-105 transition duration-300"
        >
          Login
        </button>

        <button
          onClick={() => navigate("/signup")}
          className="bg-purple-600 hover:bg-purple-700 hover:scale-105 shadow-[0_0_25px_rgba(168,85,247,0.5)] px-8 py-3 rounded-2xl text-lg font-semibold transition duration-300"
        >
          Sign Up
        </button>

      </div>

    </div>
  );
}

export default Navbar;