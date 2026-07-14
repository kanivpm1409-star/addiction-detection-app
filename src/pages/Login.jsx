import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {

    if (!email || !password) {

      alert("Please fill all fields");

      return;
    }

    const storedUser =
      JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {

      alert("No account found. Please Sign Up.");

      return;
    }

    if (storedUser.email !== email) {

      alert("Incorrect Email");

      return;
    }

    if (storedUser.password !== password) {

      alert("Incorrect Password");

      return;
    }

    localStorage.setItem(
      "isLoggedIn",
      "true"
    );

    alert("Login Successful 😄");

    const addictions =
  JSON.parse(localStorage.getItem("addictions"));

if (!addictions || addictions.length === 0) {

  navigate("/selection");

} else {

  navigate("/home");
}
  };

  return (

    <div className="min-h-screen bg-[#0F172A] flex items-center justify-center px-6">

      <div className="w-full max-w-md bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl p-8">

        <h1 className="text-4xl font-bold text-purple-500 text-center mb-8">
          Welcome Back
        </h1>

        <div className="flex flex-col gap-5">

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-purple-500"
          />

          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="bg-white/10 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-purple-500"
          />

          <button
            onClick={handleLogin}
            className="bg-purple-600 hover:bg-purple-700 py-3 rounded-xl font-semibold transition"
          >
            Login
          </button>

          <p className="text-gray-400 text-center">

            Don’t have an account?{" "}

            <Link
              to="/signup"
              className="text-purple-400 hover:underline"
            >
              Sign Up
            </Link>

          </p>

        </div>

      </div>

    </div>

  );
}

export default Login;