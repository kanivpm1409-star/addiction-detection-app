import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Signup() {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = () => {

    if (!name || !email || !password) {

      alert("Please fill all fields");
      return;
    }

    const userData = {
      name: name,
      email: email,
      password: password,
      joined: new Date().toLocaleDateString(),
    };

    localStorage.setItem(
      "user",
      JSON.stringify(userData)
    );

    localStorage.setItem(
      "isLoggedIn",
      "true"
    );

    alert("Account Created Successfully 😄");

    navigate("/profile-setup");
  };

  return (

    <div className="min-h-screen bg-[#0F172A] flex items-center justify-center px-6">

      <div className="w-full max-w-md bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl p-8">

        <h1 className="text-4xl font-bold text-purple-500 text-center mb-8">
          Create Account
        </h1>

        <div className="flex flex-col gap-5">

          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-purple-500"
          />

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-purple-500"
          />

          <input
            type="password"
            placeholder="Create password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-purple-500"
          />

          <button
            onClick={handleSignup}
            className="bg-purple-600 hover:bg-purple-700 py-3 rounded-xl font-semibold transition"
          >
            Sign Up
          </button>

          <p className="text-gray-400 text-center">

            Already have an account?{" "}

            <Link
              to="/login"
              className="text-purple-400 hover:underline"
            >
              Login
            </Link>

          </p>

        </div>

      </div>

    </div>

  );
}

export default Signup;