import { useNavigate } from "react-router-dom";

function Home() {

  const navigate = useNavigate();

  const analysis =
    JSON.parse(localStorage.getItem("analysis")) || {};

  const currentStreak =
    localStorage.getItem("currentStreak") || 1;
  
  const user =
  JSON.parse(localStorage.getItem("user")) || {};

  return (
    <div className="min-h-screen bg-[#0F172A] text-white px-8 py-12">

      {/* HEADER */}

      <div className="flex items-center justify-between mb-14">

  <div className="flex items-center gap-6">

    <div className="w-24 h-24 rounded-full bg-purple-600 flex items-center justify-center text-4xl font-bold shadow-[0_0_25px_rgba(168,85,247,0.5)]">

      {user?.name?.charAt(0)?.toUpperCase() || "U"}

    </div>

    <div>

      <h1 className="text-5xl font-bold text-purple-500 mb-2">
        Welcome Back, {user?.name || "User"} 👋
      </h1>

      <p className="text-gray-400 text-lg">
        Continue rebuilding control one day at a time.
      </p>

      <p className="text-gray-500 text-sm mt-2">
        Joined: {user?.joined || "Recently"}
      </p>

    </div>

  </div>

  <div className="bg-white/10 border border-white/10 rounded-3xl px-8 py-6">

    <p className="text-orange-400 text-lg font-semibold mb-2">
      🔥 Recovery Streak
    </p>

    <h2 className="text-4xl font-bold">
      {currentStreak} Days
    </h2>

  </div>

</div>

      {/* TOP CARDS */}

      <div className="grid md:grid-cols-3 gap-8">

        <div className="bg-white/10 border border-white/10 rounded-3xl p-8">

          <h2 className="text-2xl text-orange-400 font-bold mb-4">
            Current Streak 🔥
          </h2>

          <p className="text-5xl font-bold">
            {currentStreak} Days
          </p>

        </div>

        <div className="bg-white/10 border border-white/10 rounded-3xl p-8">

          <h2 className="text-2xl text-purple-400 font-bold mb-4">
            Recovery Score
          </h2>

          <p className="text-5xl font-bold">
            {analysis.score || 0}
          </p>

        </div>

        <div className="bg-white/10 border border-white/10 rounded-3xl p-8">

          <h2 className="text-2xl text-pink-400 font-bold mb-4">
            Readiness
          </h2>

          <p className="text-3xl font-bold">
            {analysis.recovery_readiness || "Unknown"}
          </p>

        </div>

      </div>

      {/* MOTIVATION */}

      <div className="mt-10 bg-white/10 border border-white/10 rounded-3xl p-8">

        <h2 className="text-3xl text-purple-400 font-bold mb-6">
          Daily Motivation
        </h2>

        <p className="text-2xl text-gray-300 leading-relaxed">
          Recovery is not about perfection.
          It’s about choosing yourself repeatedly,
          even after difficult days.
        </p>

      </div>

      {/* QUICK ACTIONS */}

      <div className="mt-10 grid md:grid-cols-2 gap-8">

        <div
          onClick={() => navigate("/journal")}
          className="bg-white/10 border border-white/10 rounded-3xl p-8 cursor-pointer hover:scale-105 transition"
        >

          <h2 className="text-3xl text-purple-400 font-bold mb-4">
            📖 Continue Journal
          </h2>

          <p className="text-gray-300 text-lg">
            Reflect on today’s emotions, triggers, and recovery progress.
          </p>

        </div>

        <div
          onClick={() => navigate("/dashboard")}
          className="bg-white/10 border border-white/10 rounded-3xl p-8 cursor-pointer hover:scale-105 transition"
        >

          <h2 className="text-3xl text-purple-400 font-bold mb-4">
            📊 View Dashboard
          </h2>

          <p className="text-gray-300 text-lg">
            Explore your recovery insights and behavioral analysis.
          </p>

        </div>

      </div>

      {/* AI INSIGHT */}

      <div className="mt-10 bg-white/10 border border-white/10 rounded-3xl p-8">

        <h2 className="text-3xl text-purple-400 font-bold mb-6">
          AI Recovery Insight
        </h2>

        <p className="text-xl text-gray-300 leading-relaxed">

          Consistency and emotional awareness are your strongest recovery tools.
          Continue tracking your triggers and progress daily to strengthen behavioral control.

        </p>

      </div>

    </div>
  );
}

export default Home;