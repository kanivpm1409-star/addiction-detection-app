import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Selection() {

  const navigate = useNavigate();

  const [selectedAddictions, setSelectedAddictions] =
    useState([]);

  const addictionOptions = [

    "Smoking",
    "Alcohol",
    "Nicotine",
    "Social Media",
    "Instagram Scrolling",
    "TikTok Scrolling",
    "YouTube Addiction",
    "Gaming",
    "Mobile Gaming",
    "PC Gaming",
    "Online Gambling",
    "Betting",
    "Shopping",
    "Online Shopping",
    "Junk Food",
    "Sugar",
    "Fast Food",
    "Energy Drinks",
    "Caffeine",
    "Pornography",
    "Adult Content Dependency",
    "Masturbation Dependency",
    "Doom Scrolling",
    "Phone Dependency",
    "Screen Addiction",
    "Netflix Binge Watching",
    "Series Binge Watching",
    "Anime Binge Watching",
    "Music Dependency",
    "Validation Seeking",
    "Attention Seeking",
    "Overthinking",
    "Sleep Procrastination",
    "Isolation",
    "Toxic Relationships",
    "Workaholism",
    "Study Burnout",
    "Perfectionism",
    "Anger Dependency",
    "Self Harm Thoughts",
    "Negative Thinking",
    "Emotional Eating",
    "Stress Dependency",
    "Gym Obsession",
    "Mirror Checking",
    "Luxury Spending",
    "Crypto Trading Obsession",
    "Stock Market Addiction",
    "Revenge Motivation",
    "People Pleasing",
    "Validation Through Likes",
    "Relationship Dependency",
    "Love Addiction",
    "Breakup Obsession",
    "Fear of Missing Out",
    "Late Night Wakefulness",
    "Sleep Avoidance",
    "Fantasy Escapism",
    "AI Chat Dependency",
    "Internet Dependency"

  ];

  const handleContinue = () => {

    if (selectedAddictions.length === 0) {

      alert("Select at least one addiction");

      return;
    }

    localStorage.setItem(
      "addictions",
      JSON.stringify(selectedAddictions)
    );

    navigate("/questionnaire");
  };

  return (

    <div className="min-h-screen bg-[#0F172A] text-white px-6 py-12">

      <h1 className="text-5xl font-bold text-purple-500 text-center mb-6">
        Choose Your Struggles
      </h1>

      <p className="text-center text-gray-400 mb-12">
        Select all habits or addictions affecting your life
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-7xl mx-auto">

        {addictionOptions.map((item, index) => (

          <div
            key={index}
            onClick={() => {

              if (selectedAddictions.includes(item)) {

                setSelectedAddictions(
                  selectedAddictions.filter(
                    (addiction) => addiction !== item
                  )
                );

              } else {

                setSelectedAddictions([
                  ...selectedAddictions,
                  item
                ]);

              }

            }}
            className={`p-4 rounded-2xl border cursor-pointer transition duration-300 ${
              selectedAddictions.includes(item)
                ? "bg-purple-600 border-purple-400"
                : "bg-white/10 border-white/10 hover:bg-white/20"
            }`}
          >

            <p className="text-center font-semibold">
              {item}
            </p>

          </div>

        ))}

      </div>

      <div className="flex justify-center mt-12">

        <button
          onClick={handleContinue}
          className="bg-purple-600 hover:bg-purple-700 hover:scale-105 transition duration-300 px-10 py-4 rounded-2xl text-lg font-semibold"
        >
          Continue
        </button>

      </div>

    </div>

  );
}

export default Selection;