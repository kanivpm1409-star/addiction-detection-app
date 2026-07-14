import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { motion } from "framer-motion";
function Landing() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-[#0F172A] text-white flex flex-col items-center justify-center px-6 relative overflow-hidden">
        <div className="absolute w-72 h-72 bg-purple-500/20 rounded-full blur-3xl top-10 left-10"></div>

<div className="absolute w-72 h-72 bg-pink-500/20 rounded-full blur-3xl bottom-10 right-10"></div>
        <Navbar />
      
    <motion.h1
  initial={{ opacity: 0, y: 50 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
  className="text-7xl md:text-8xl font-extrabold text-purple-500 mb-6 text-center drop-shadow-[0_0_25px_rgba(168,85,247,0.8)]"
>
  Reclaim
</motion.h1>

<motion.p
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1, delay: 0.3 }}
  className="text-lg md:text-2xl text-gray-300 text-center max-w-3xl leading-relaxed mb-10"
>
  Small habits can become invisible prisons.
  <br />
  Start your recovery journey and rebuild control over your life.
</motion.p>
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1, delay: 0.6 }}
>

  <button
    onClick={() => navigate("/signup")}
    className="bg-purple-600 hover:bg-purple-700 hover:scale-105 shadow-[0_0_25px_rgba(168,85,247,0.5)] px-10 py-4 rounded-2xl text-lg font-semibold transition duration-300"
  >
    Start Recovery
  </button>

</motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-24 w-full max-w-6xl">

  <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:scale-105 transition">
    <h2 className="text-2xl font-bold text-purple-400 mb-4">
      Addiction Analysis
    </h2>

    <p className="text-gray-300 leading-relaxed">
      Understand behavioral patterns, emotional dependency, and recovery needs through intelligent analysis.
    </p>
  </div>

  <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:scale-105 transition">
    <h2 className="text-2xl font-bold text-purple-400 mb-4">
      Daily Recovery Tracking
    </h2>

    <p className="text-gray-300 leading-relaxed">
      Track moods, urges, sleep quality, and progress with streak systems and analytics.
    </p>
  </div>

  <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl p-8 hover:scale-105 transition">
    <h2 className="text-2xl font-bold text-purple-400 mb-4">
      Emotional Wellness
    </h2>

    <p className="text-gray-300 leading-relaxed">
      Journal your emotions, identify triggers, and receive supportive recovery guidance.
    </p>
  </div>

</div>
      </div>


  );
}

export default Landing;