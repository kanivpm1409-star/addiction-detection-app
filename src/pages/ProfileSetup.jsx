import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ProfileSetup() {

  const navigate = useNavigate();

  const existingUser =
    JSON.parse(localStorage.getItem("user")) || {};

  const [age, setAge] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState("");
  const [occupation, setOccupation] = useState("");
  const [emotionalState, setEmotionalState] =
    useState("");

  const [recoveryGoals, setRecoveryGoals] =
    useState("");

  const handleContinue = () => {

    const updatedUser = {

      ...existingUser,

      age,
      dob,
      gender,
      occupation,
      emotionalState,
      recoveryGoals

    };

    localStorage.setItem(
      "user",
      JSON.stringify(updatedUser)
    );

    navigate("/selection");
  };

  return (

    <div className="min-h-screen bg-[#0F172A] text-white px-6 py-16">

      <h1 className="text-5xl font-bold text-purple-500 text-center mb-6">

        Complete Your Profile

      </h1>

      <p className="text-center text-gray-400 mb-12">

        Help us personalize your recovery journey

      </p>

      <div className="max-w-4xl mx-auto bg-white/10 border border-white/10 rounded-3xl p-10 flex flex-col gap-6">

        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          className="bg-[#1E293B] border border-gray-600 rounded-2xl px-5 py-4 outline-none focus:border-purple-500"
        />

        <input
          type="date"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
          className="bg-[#1E293B] border border-gray-600 rounded-2xl px-5 py-4 outline-none focus:border-purple-500"
        />

        <select
          value={gender}
          onChange={(e) => setGender(e.target.value)}
          className="bg-[#1E293B] border border-gray-600 rounded-2xl px-5 py-4 outline-none focus:border-purple-500"
        >

          <option value="">
            Select Gender
          </option>

          <option>
            Male
          </option>

          <option>
            Female
          </option>

          <option>
            Prefer not to say
          </option>

        </select>

        <input
          type="text"
          placeholder="Occupation / Student"
          value={occupation}
          onChange={(e) => setOccupation(e.target.value)}
          className="bg-[#1E293B] border border-gray-600 rounded-2xl px-5 py-4 outline-none focus:border-purple-500"
        />

        <textarea
          placeholder="How are you emotionally feeling lately?"
          value={emotionalState}
          onChange={(e) =>
            setEmotionalState(e.target.value)
          }
          className="bg-[#1E293B] border border-gray-600 rounded-2xl px-5 py-4 min-h-[140px] outline-none focus:border-purple-500"
        />

        <textarea
          placeholder="What recovery goals do you want to achieve?"
          value={recoveryGoals}
          onChange={(e) =>
            setRecoveryGoals(e.target.value)
          }
          className="bg-[#1E293B] border border-gray-600 rounded-2xl px-5 py-4 min-h-[140px] outline-none focus:border-purple-500"
        />

        <button
          onClick={handleContinue}
          className="bg-purple-600 hover:bg-purple-700 hover:scale-105 transition duration-300 py-4 rounded-2xl text-lg font-semibold shadow-[0_0_25px_rgba(168,85,247,0.5)]"
        >

          Continue

        </button>

      </div>

    </div>

  );
}

export default ProfileSetup;