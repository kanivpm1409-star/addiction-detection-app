import { Outlet, useNavigate } from "react-router-dom";

function AppLayout() {

  const navigate = useNavigate();

  const user =
    JSON.parse(localStorage.getItem("user")) || {};

  const handleLogout = () => {

    localStorage.removeItem("isLoggedIn");

    navigate("/login");
  };

  return (

    <div className="min-h-screen bg-[#0F172A] text-white flex">

      {/* SIDEBAR */}

      <div className="w-[260px] bg-[#111827] border-r border-white/10 p-6 flex flex-col">

        {/* LOGO */}

        <h1
          onClick={() => navigate("/home")}
          className="text-5xl font-bold text-purple-500 mb-12 cursor-pointer"
        >
          Reclaim
        </h1>

        {/* NAVIGATION */}

        <div className="flex flex-col gap-4">

          <button
            onClick={() => navigate("/home")}
            className="text-left px-4 py-3 rounded-2xl hover:bg-purple-500/20 transition"
          >
            🏠 Home
          </button>

          <button
            onClick={() => navigate("/dashboard")}
            className="text-left px-4 py-3 rounded-2xl hover:bg-purple-500/20 transition"
          >
            📊 Dashboard
          </button>

          <button
            onClick={() => navigate("/journal")}
            className="text-left px-4 py-3 rounded-2xl hover:bg-purple-500/20 transition"
          >
            📖 Journal
          </button>

          <button
            onClick={() => navigate("/progress")}
            className="text-left px-4 py-3 rounded-2xl hover:bg-purple-500/20 transition"
          >
            📈 Progress
          </button>

        </div>

        {/* LOGOUT */}

        <div className="mt-auto">

          <button
            onClick={handleLogout}
            className="w-full bg-red-500/20 border border-red-500 text-red-400 py-3 rounded-2xl hover:bg-red-500/30 transition"
          >
            Logout
          </button>

        </div>

      </div>

      {/* MAIN CONTENT */}

      <div className="flex-1 flex flex-col">

        {/* TOP NAVBAR */}

        <div className="flex justify-end items-center px-10 py-6 border-b border-white/10">

          <div
            onClick={() => navigate("/profile")}
            className="flex items-center gap-4 bg-white/10 border border-white/10 px-5 py-3 rounded-2xl cursor-pointer hover:bg-white/20 transition"
          >

            {/* PROFILE IMAGE */}

            <div className="w-14 h-14 rounded-full overflow-hidden bg-purple-600 flex items-center justify-center text-xl font-bold">

              {user.profilePic ? (

                <img
                  src={user.profilePic}
                  alt="profile"
                  className="w-full h-full object-cover"
                />

              ) : (

                user?.name?.charAt(0)?.toUpperCase() || "U"

              )}

            </div>

            {/* USER INFO */}

            <div>

              <h2 className="font-bold text-lg">
                {user?.name || "User"}
              </h2>

              <p className="text-gray-400 text-sm">
                Recovery Journey
              </p>

            </div>

          </div>

        </div>

        {/* PAGE CONTENT */}

        <div className="flex-1 overflow-y-auto p-8">

          <Outlet />

        </div>

      </div>

    </div>

  );
}

export default AppLayout;