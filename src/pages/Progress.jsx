import { useState } from "react";

function Progress() {

  const [mood, setMood] = useState("");
  const [sleep, setSleep] = useState("");
  const [urges, setUrges] = useState("");
  const [productivity, setProductivity] = useState("");

  const savedProgress =
    JSON.parse(localStorage.getItem("dailyProgress")) || [];

  const generateAIInsight = () => {

    if (savedProgress.length === 0) {

      return "Start tracking daily progress to unlock personalized recovery insights.";
    }

    let stressCount = 0;
    let highUrges = 0;
    let poorSleep = 0;
    let lowProductivity = 0;

    savedProgress.forEach((item) => {

      const mood =
        item.mood?.toLowerCase() || "";

      const urges =
        item.urges?.toLowerCase() || "";

      const sleep =
        item.sleep?.toLowerCase() || "";

      const productivity =
        item.productivity?.toLowerCase() || "";

      if (
        mood.includes("stress") ||
        mood.includes("anxious") ||
        mood.includes("sad")
      ) {

        stressCount++;
      }

      if (
        urges.includes("high") ||
        urges.includes("strong")
      ) {

        highUrges++;
      }

      if (
        sleep.includes("poor") ||
        sleep.includes("bad") ||
        sleep.includes("interrupted")
      ) {

        poorSleep++;
      }

      if (
        productivity.includes("low") ||
        productivity.includes("distracted")
      ) {

        lowProductivity++;
      }

    });

    let insight = "";

    if (stressCount >= 3) {

      insight +=
        "Your recent entries suggest emotional stress is consistently affecting your recovery. ";
    }

    if (highUrges >= 3) {

      insight +=
        "High urge patterns are appearing frequently. Focus on trigger management and healthier coping routines. ";
    }

    if (poorSleep >= 3) {

      insight +=
        "Sleep inconsistency may be weakening emotional control and increasing relapse vulnerability. ";
    }

    if (lowProductivity >= 3) {

      insight +=
        "Reduced productivity patterns may be connected with emotional exhaustion or addictive behavior cycles. ";
    }

    if (insight === "") {

      insight =
        "Your recovery consistency appears stable. Continue tracking your emotions and habits daily.";
    }

    return insight;
  };

  const aiInsight =
    generateAIInsight();

  const handleSave = () => {

    const todayData = {
      mood,
      sleep,
      urges,
      productivity,
      date: new Date().toLocaleDateString(),
    };

    const existingData =
      JSON.parse(localStorage.getItem("dailyProgress")) || [];

    existingData.push(todayData);

    localStorage.setItem(
      "dailyProgress",
      JSON.stringify(existingData)
    );

    alert("Daily Progress Saved 😄");
  };

  return (

    <div className="min-h-screen bg-[#0F172A] text-white px-8 py-12">

      <h1 className="text-5xl font-bold text-purple-500 mb-6">
        Daily Progress Tracker
      </h1>

      <p className="text-gray-400 text-lg mb-12">
        Track your emotional and recovery progress daily.
      </p>

      <div className="max-w-4xl flex flex-col gap-6">

        {/* MOOD */}

        <div className="bg-white/10 border border-white/10 rounded-3xl p-6">

          <h2 className="text-2xl text-purple-400 font-bold mb-4">
            Current Mood 😊
          </h2>

          <input
            type="text"
            placeholder="Happy, stressed, calm..."
            value={mood}
            onChange={(e) => setMood(e.target.value)}
            className="w-full bg-[#1E293B] border border-gray-600 rounded-2xl px-4 py-3 text-white outline-none focus:border-purple-500"
          />

        </div>

        {/* SLEEP */}

        <div className="bg-white/10 border border-white/10 rounded-3xl p-6">

          <h2 className="text-2xl text-purple-400 font-bold mb-4">
            Sleep Quality 😴
          </h2>

          <input
            type="text"
            placeholder="Good, poor, interrupted..."
            value={sleep}
            onChange={(e) => setSleep(e.target.value)}
            className="w-full bg-[#1E293B] border border-gray-600 rounded-2xl px-4 py-3 text-white outline-none focus:border-purple-500"
          />

        </div>

        {/* URGES */}

        <div className="bg-white/10 border border-white/10 rounded-3xl p-6">

          <h2 className="text-2xl text-purple-400 font-bold mb-4">
            Urge Level 🔥
          </h2>

          <input
            type="text"
            placeholder="Low, moderate, high..."
            value={urges}
            onChange={(e) => setUrges(e.target.value)}
            className="w-full bg-[#1E293B] border border-gray-600 rounded-2xl px-4 py-3 text-white outline-none focus:border-purple-500"
          />

        </div>

        {/* PRODUCTIVITY */}

        <div className="bg-white/10 border border-white/10 rounded-3xl p-6">

          <h2 className="text-2xl text-purple-400 font-bold mb-4">
            Productivity 📈
          </h2>

          <input
            type="text"
            placeholder="Focused, distracted..."
            value={productivity}
            onChange={(e) => setProductivity(e.target.value)}
            className="w-full bg-[#1E293B] border border-gray-600 rounded-2xl px-4 py-3 text-white outline-none focus:border-purple-500"
          />

        </div>

        {/* SAVE BUTTON */}

        <button
          onClick={handleSave}
          className="bg-purple-600 hover:bg-purple-700 hover:scale-105 transition duration-300 px-10 py-4 rounded-2xl text-lg font-semibold shadow-[0_0_25px_rgba(168,85,247,0.5)]"
        >
          Save Daily Progress
        </button>

      </div>

      {/* RECOVERY ANALYTICS */}

      <div className="max-w-5xl mt-14">

        <h2 className="text-4xl font-bold text-purple-500 mb-8">
          Recovery Analytics
        </h2>

        <div className="grid gap-6">

          {savedProgress
            .slice()
            .reverse()
            .map((item, index) => (

              <div
                key={index}
                className="bg-white/10 border border-white/10 rounded-3xl p-6"
              >

                <div className="flex justify-between items-center mb-4">

                  <h2 className="text-2xl text-purple-400 font-bold">
                    {item.date}
                  </h2>

                  <div className="bg-purple-600/20 border border-purple-500 px-4 py-2 rounded-xl">

                    Mood: {item.mood}

                  </div>

                </div>

                <div className="grid md:grid-cols-3 gap-4">

                  <div className="bg-[#1E293B] rounded-2xl p-4">

                    <p className="text-gray-400 mb-2">
                      Sleep
                    </p>

                    <h3 className="text-xl font-bold">
                      {item.sleep}
                    </h3>

                  </div>

                  <div className="bg-[#1E293B] rounded-2xl p-4">

                    <p className="text-gray-400 mb-2">
                      Urges
                    </p>

                    <h3 className="text-xl font-bold">
                      {item.urges}
                    </h3>

                  </div>

                  <div className="bg-[#1E293B] rounded-2xl p-4">

                    <p className="text-gray-400 mb-2">
                      Productivity
                    </p>

                    <h3 className="text-xl font-bold">
                      {item.productivity}
                    </h3>

                  </div>

                </div>

              </div>

            ))}

        </div>

      </div>

      {/* AI INSIGHT */}

      <div className="max-w-5xl mt-14 bg-white/10 border border-white/10 rounded-3xl p-8">

        <h2 className="text-4xl font-bold text-purple-500 mb-6">
          AI Recovery Insight
        </h2>

        <p className="text-xl text-gray-300 leading-relaxed">
          {aiInsight}
        </p>

      </div>

    </div>

  );
}

export default Progress;