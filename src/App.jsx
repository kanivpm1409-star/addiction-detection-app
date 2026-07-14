import { BrowserRouter, Routes, Route } from "react-router-dom";

import app from "./firebase/firebase";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Selection from "./pages/Selection";
import Questionnaire from "./pages/Questionnaire";

import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Journal from "./pages/Journal";
import Progress from "./pages/Progress";
import Profile from "./pages/Profile";
import ProfileSetup from "./pages/ProfileSetup";

import AppLayout from "./layouts/AppLayout";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  
  console.log(app);

  return (

    <BrowserRouter>

      <Routes>

        {/* PUBLIC ROUTES */}

        <Route path="/" element={<Landing />} />

        <Route path="/login" element={<Login />} />

        <Route path="/signup" element={<Signup />} />

        <Route
  path="/profile-setup"
  element={<ProfileSetup />}
/>

        {/* ONBOARDING */}

        <Route path="/selection" element={<Selection />} />

        <Route
          path="/questionnaire"
          element={<Questionnaire />}
        />

        {/* PROTECTED APP */}

        <Route
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >

          <Route path="/home" element={<Home />} />

          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/journal" element={<Journal />} />

          <Route path="/progress" element={<Progress />} />

          <Route path="/profile" element={<Profile />} />

        </Route>

      </Routes>

    </BrowserRouter>

  );
}

export default App;