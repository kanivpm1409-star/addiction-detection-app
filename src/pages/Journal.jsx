import { useState } from "react";

function Journal() {

  const [entry, setEntry] = useState("");
  const [analysis, setAnalysis] = useState("");
  
  const analyzeJournal = (text) => {

  const lowerText = text.toLowerCase();

  let result = "";

  if (
    lowerText.includes("stress") ||
    lowerText.includes("anxiety")
  ) {

    result +=
      "Your journal indicates emotional stress triggers affecting recovery. ";
  }

  if (
    lowerText.includes("relapse") ||
    lowerText.includes("failed") ||
    lowerText.includes("again")
  ) {

    result +=
      "There are signs of relapse patterns that may require stronger coping strategies. ";
  }

  if (
    lowerText.includes("improved") ||
    lowerText.includes("better") ||
    lowerText.includes("controlled")
  ) {

    result +=
      "Your responses show positive recovery progress and increasing self-awareness. ";
  }

  if (
    lowerText.includes("lonely") ||
    lowerText.includes("sad")
  ) {

    result +=
      "Emotional isolation may be influencing addictive tendencies. ";
  }

  if (result === "") {

    result =
      "Your recovery journey is being monitored. Continue journaling consistently for deeper behavioral insights.";
  }

  return result;
};
  const handleSave = () => {

    const previousEntries =
      JSON.parse(localStorage.getItem("journalEntries")) || [];
    const analyzedText =
  analyzeJournal(entry);

setAnalysis(analyzedText);
    const newEntry = {
      text: entry,
      date: new Date().toLocaleDateString(),
    };

    previousEntries.push(newEntry);

    localStorage.setItem(
      "journalEntries",
      JSON.stringify(previousEntries)
    );

    alert("Journal Saved 😄");

    setEntry("");

    let currentStreak =
  parseInt(localStorage.getItem("currentStreak")) || 0;

currentStreak += 1;

localStorage.setItem(
  "currentStreak",
  currentStreak
);

let longestStreak =
  parseInt(localStorage.getItem("longestStreak")) || 0;

if (currentStreak > longestStreak) {

  localStorage.setItem(
    "longestStreak",
    currentStreak
  );
}

  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-white px-6 py-16">

      <h1 className="text-5xl font-bold text-center text-purple-500 mb-6">
        Daily Recovery Journal
      </h1>

      <p className="text-center text-gray-400 mb-12">
        Reflect honestly about your recovery journey today.
      </p>

      <div className="max-w-4xl mx-auto bg-white/10 border border-white/10 rounded-3xl p-8">

        <textarea
          value={entry}
          onChange={(e) => setEntry(e.target.value)}
          placeholder="How was your day? What triggers, improvements, or struggles did you experience?"
          className="w-full min-h-[250px] bg-[#1E293B] border border-gray-600 rounded-2xl px-6 py-4 text-white placeholder-gray-400 outline-none focus:border-purple-500"
        />

        <div className="flex justify-center mt-8">

          <button
            onClick={handleSave}
            className="bg-purple-600 hover:bg-purple-700 hover:scale-105 transition duration-300 px-8 py-4 rounded-2xl text-lg font-semibold"
          >
            Save Journal
          </button>

        </div>

      </div>
    {analysis && (

  <div className="max-w-4xl mx-auto mt-10 bg-white/10 border border-white/10 rounded-3xl p-8">

    <h2 className="text-3xl text-purple-400 font-bold mb-6">
      AI Recovery Insight
    </h2>

    <p className="text-xl text-gray-300 leading-relaxed">
      {analysis}
    </p>

  </div>

)}
    </div>
  );
}

export default Journal;