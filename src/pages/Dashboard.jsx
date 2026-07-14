import { useNavigate } from "react-router-dom";

function Dashboard() {

  const navigate = useNavigate();

  const analysis =
    JSON.parse(localStorage.getItem("analysis")) || {};

  const addictions =
    JSON.parse(localStorage.getItem("addictions")) || [];

  const currentStreak =
    localStorage.getItem("currentStreak") || 1;

  const longestStreak =
    localStorage.getItem("longestStreak") || 1;

  const recommendationMap = {

    "Smoking": {
      insight:
        "Your responses indicate dependency patterns linked with cravings, stress, and environmental triggers.",

      recommendations: [
        "Avoid environments associated with smoking triggers.",
        "Practice breathing exercises during cravings.",
        "Track emotional situations increasing urges.",
        "Reduce dependency gradually instead of abruptly."
      ]
    },

    "Alcohol": {
      insight:
        "Alcohol usage patterns suggest emotional coping and stress-based consumption habits.",

      recommendations: [
        "Avoid social environments encouraging drinking.",
        "Hydrate regularly during cravings.",
        "Track emotional situations leading to alcohol urges.",
        "Replace drinking routines with healthier habits."
      ]
    },

    "Gaming": {
      insight:
        "Your gaming behavior shows signs of escapism and excessive time dependency.",

      recommendations: [
        "Set fixed gaming time limits daily.",
        "Avoid late-night gaming sessions.",
        "Replace gaming with physical activities.",
        "Focus on offline social interactions."
      ]
    },

    "Social Media": {
      insight:
        "Your responses indicate emotional dependency on digital validation and scrolling habits.",

      recommendations: [
        "Turn off unnecessary notifications.",
        "Avoid social media immediately after waking up.",
        "Schedule intentional offline periods.",
        "Reduce scrolling before sleep."
      ]
    },

    "Sleep Procrastination": {
      insight:
        "Your sleep patterns suggest delayed rest cycles and mental overstimulation.",

      recommendations: [
        "Maintain a fixed bedtime routine.",
        "Reduce screen exposure before sleep.",
        "Avoid caffeine late in the day.",
        "Create a distraction-free sleep environment."
      ]
    },

    "Doom Scrolling": {
      insight:
        "Your behavior suggests compulsive scrolling triggered by stress and emotional overload.",

      recommendations: [
        "Limit exposure to negative content.",
        "Use app timers for scrolling apps.",
        "Practice mindfulness during stress periods.",
        "Replace scrolling with calming routines."
      ]
    },

    "Junk Food": {
      insight:
        "Your eating habits may be emotionally triggered during stress or low mood periods.",

      recommendations: [
        "Track emotional eating triggers.",
        "Reduce impulsive snacking gradually.",
        "Maintain structured meal timings.",
        "Replace unhealthy snacks with healthier alternatives."
      ]
    }

  };

  const dynamicInsights = addictions.map((addiction) => {

    if (recommendationMap[addiction]) {

      return {
        addiction,
        ...recommendationMap[addiction]
      };
    }

    return {

      addiction,

      insight:
        `${addiction} appears to be affecting your emotional balance and daily consistency.`,

      recommendations: [
        `Track situations triggering ${addiction.toLowerCase()}.`,
        "Focus on gradual behavioral improvement.",
        "Practice mindful recovery routines daily.",
        "Maintain emotional awareness during urges."
      ]
    };

  });

  return (

    <div className="min-h-screen bg-[#0F172A] text-white px-6 py-16">

      {/* HEADER */}

      <h1 className="text-5xl font-bold text-center text-purple-500 mb-6">
        Recovery Dashboard
      </h1>

      <p className="text-center text-gray-400 mb-14">
        Your personalized recovery insights
      </p>

      {/* SCORE + SEVERITY */}

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">

        <div className="bg-white/10 border border-white/10 rounded-3xl p-8">

          <h2 className="text-2xl text-purple-400 font-bold mb-4">
            Recovery Score
          </h2>

          <p className="text-6xl font-bold text-white">
            {analysis.score || 0}
          </p>

        </div>

        <div className="bg-white/10 border border-white/10 rounded-3xl p-8">

          <h2 className="text-2xl text-purple-400 font-bold mb-4">
            Severity Level
          </h2>

          <p className="text-5xl font-bold text-white">
            {analysis.severity || "Unknown"}
          </p>

        </div>

      </div>

      {/* STREAKS */}

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 mt-10">

        <div className="bg-white/10 border border-white/10 rounded-3xl p-8 text-center">

          <h2 className="text-2xl text-orange-400 font-bold mb-4">
            Current Streak 🔥
          </h2>

          <p className="text-6xl font-bold text-white">
            {currentStreak} Days
          </p>

        </div>

        <div className="bg-white/10 border border-white/10 rounded-3xl p-8 text-center">

          <h2 className="text-2xl text-yellow-400 font-bold mb-4">
            Longest Streak 🏆
          </h2>

          <p className="text-6xl font-bold text-white">
            {longestStreak} Days
          </p>

        </div>

      </div>

      {/* RECOVERY READINESS */}

      <div className="max-w-5xl mx-auto mt-10 bg-white/10 border border-white/10 rounded-3xl p-8">

        <h2 className="text-3xl text-purple-400 font-bold mb-6">
          Recovery Readiness
        </h2>

        <p className="text-2xl text-gray-200">
          {analysis.recovery_readiness || "Unknown"}
        </p>

      </div>

      {/* SELECTED HABITS */}

      <div className="max-w-5xl mx-auto mt-10 bg-white/10 border border-white/10 rounded-3xl p-8">

        <h2 className="text-3xl text-purple-400 font-bold mb-6">
          Selected Habits
        </h2>

        <div className="flex flex-wrap gap-4">

          {addictions.map((item, index) => (

            <div
              key={index}
              className="bg-purple-600/20 border border-purple-500 px-6 py-3 rounded-2xl"
            >
              {item}
            </div>

          ))}

        </div>

      </div>

      {/* DYNAMIC INSIGHTS */}

      {dynamicInsights.map((item, index) => (

        <div
          key={index}
          className="max-w-5xl mx-auto mt-10"
        >

          {/* INSIGHT */}

          <div className="bg-white/10 border border-white/10 rounded-3xl p-8 mb-6">

            <h2 className="text-3xl text-purple-400 font-bold mb-4">

              {item.addiction} Insight

            </h2>

            <p className="text-xl text-gray-300 leading-relaxed">

              {item.insight}

            </p>

          </div>

          {/* RECOMMENDATIONS */}

          <div className="bg-white/10 border border-white/10 rounded-3xl p-8">

            <h2 className="text-3xl text-purple-400 font-bold mb-6">

              Personalized Recommendations

            </h2>

            <ul className="space-y-4 text-gray-300 text-lg">

              {item.recommendations.map((rec, idx) => (

                <li key={idx}>
                  • {rec}
                </li>

              ))}

            </ul>

          </div>

        </div>

      ))}

      {/* JOURNAL BUTTON */}

      <div className="flex justify-center mt-12">

        <button
          onClick={() => navigate("/journal")}
          className="bg-purple-600 hover:bg-purple-700 hover:scale-105 transition duration-300 px-10 py-4 rounded-2xl text-lg font-semibold shadow-[0_0_25px_rgba(168,85,247,0.5)]"
        >
          Write Today’s Journal
        </button>

      </div>

    </div>
  );
}

export default Dashboard;