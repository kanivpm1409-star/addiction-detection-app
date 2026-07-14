import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import API from "../services/api";

function Questionnaire() {

  const selectedAddictions =
    JSON.parse(localStorage.getItem("addictions")) || [];

  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {

    const generateQuestions = async () => {

      try {

        const res = await API.post(
          "/generate-questions",
          {
            addictions: selectedAddictions,
          }
        );

        setQuestions(res.data.questions || []);

      } catch (error) {

        console.log(error);

        alert("Backend Error Check Console");

      }

    };

    generateQuestions();

  }, []);

  return (
    <div className="min-h-screen bg-[#0F172A] text-white px-6 py-16">

      <h1 className="text-5xl font-bold text-purple-500 text-center mb-6">
        AI Recovery Questionnaire
      </h1>

      <p className="text-center text-gray-400 mb-12">
        Personalized behavioral assessment
      </p>

      <div className="text-center mb-14">

        <p className="text-gray-400 text-lg mb-2">
          Answer these questions for:
        </p>

        <h2 className="text-4xl font-bold text-purple-400">
          {selectedAddictions.join(", ")}
        </h2>

        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4 rounded-full"></div>

      </div>

      <div className="max-w-4xl mx-auto flex flex-col gap-6">

        {questions.length === 0 ? (

          <div className="text-center text-purple-400">
            Generating questions...
          </div>

        ) : (

          Array.isArray(questions) &&
          questions.map((question, index) => (

            <div
              key={index}
              className="bg-white/10 border border-white/10 rounded-3xl p-6"
            >

              <h2 className="text-xl text-gray-200 mb-4">
                {String(question)}
              </h2>

              <textarea
                placeholder="Type your answer..."
                value={answers[question] || ""}
                onChange={(e) =>
                  setAnswers({
                    ...answers,
                    [question]: e.target.value,
                  })
                }
                className="w-full min-h-[120px] bg-[#1E293B] border border-gray-600 rounded-2xl px-4 py-3 text-white placeholder-gray-400 outline-none focus:border-purple-500"
              />

            </div>

          ))

        )}

      </div>

      <div className="flex justify-center mt-12">

        <button
          onClick={async () => {

            alert("Analyze Started");

            try {

              const response = await API.post(
                "/analyze-recovery",
                {
                  answers: answers,
                  addictions: selectedAddictions,
                }
              );

              console.log(response.data);

              setResult(response.data);
              localStorage.setItem(
  "analysis",
  JSON.stringify(response.data)
);

setTimeout(() => {

  navigate("/dashboard");

}, 1500);

              alert("Response Received");

            } catch (error) {

              console.log(error);

              alert("Backend/API Error");

            }

          }}
          className="bg-purple-600 hover:bg-purple-700 hover:scale-105 transition duration-300 px-10 py-4 rounded-2xl text-lg font-semibold shadow-[0_0_25px_rgba(168,85,247,0.5)]"
        >
          Analyze Recovery
        </button>

      </div>

      {result !== null && (

        <div className="max-w-3xl mx-auto mt-14 bg-white/10 border border-white/10 rounded-3xl p-8 text-center">

          <h2 className="text-4xl font-bold text-purple-400 mb-4">
            Recovery Analysis
          </h2>

          <p className="text-2xl text-gray-200 mb-4">
            Severity Level:
            <span className="text-purple-400 font-bold">
              {" "} {result.severity}
            </span>
          </p>

          <p className="text-xl text-gray-300 mb-4">
            Recovery Score: {result.score}
          </p>

          <p className="text-lg text-purple-300">
            Recovery Readiness:
            {" "} {result.recovery_readiness}
          </p>

        </div>

      )}

    </div>
  );
}

export default Questionnaire;