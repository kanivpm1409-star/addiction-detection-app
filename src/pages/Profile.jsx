import { useState } from "react";

function Profile() {

  const storedUser =
    JSON.parse(localStorage.getItem("user")) || {};

  const [user, setUser] =
    useState(storedUser);

  const [preview, setPreview] =
    useState(storedUser.profilePic || "");

  const handleImageUpload = (e) => {

    const file =
      e.target.files[0];

    if (!file) return;

    const reader =
      new FileReader();

    reader.onloadend = () => {

      const updatedUser = {
        ...user,
        profilePic: reader.result
      };

      setPreview(reader.result);

      setUser(updatedUser);

      localStorage.setItem(
        "user",
        JSON.stringify(updatedUser)
      );
    };

    reader.readAsDataURL(file);
  };

  return (

    <div className="min-h-screen bg-[#0F172A] text-white px-8 py-12">

      <h1 className="text-5xl font-bold text-purple-500 mb-10">
        My Profile
      </h1>

      <div className="max-w-5xl bg-white/10 border border-white/10 rounded-3xl p-10">

        {/* PROFILE TOP */}

        <div className="flex flex-col md:flex-row items-center gap-10">

          {/* PROFILE IMAGE */}

          <div className="flex flex-col items-center">

            <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-purple-500">

              <img
                src={
                  preview ||
                  "https://via.placeholder.com/200"
                }
                alt="profile"
                className="w-full h-full object-cover"
              />

            </div>

            <label className="mt-6 bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-2xl cursor-pointer transition">

              Upload Photo

              <input
                type="file"
                accept="image/*"
                hidden
                onChange={handleImageUpload}
              />

            </label>

          </div>

          {/* USER INFO */}

          <div className="flex-1 grid md:grid-cols-2 gap-6">

            <div>

              <p className="text-gray-400 mb-2">
                Full Name
              </p>

              <h2 className="text-2xl font-bold">
                {user.name || "Unknown"}
              </h2>

            </div>

            <div>

              <p className="text-gray-400 mb-2">
                Email
              </p>

              <h2 className="text-2xl font-bold">
                {user.email || "Unknown"}
              </h2>

            </div>

            <div>

              <p className="text-gray-400 mb-2">
                Age
              </p>

              <h2 className="text-2xl font-bold">
                {user.age || "Not Added"}
              </h2>

            </div>

            <div>

              <p className="text-gray-400 mb-2">
                Gender
              </p>

              <h2 className="text-2xl font-bold">
                {user.gender || "Not Added"}
              </h2>

            </div>

            <div>

              <p className="text-gray-400 mb-2">
                Date of Birth
              </p>

              <h2 className="text-2xl font-bold">
                {user.dob || "Not Added"}
              </h2>

            </div>

            <div>

              <p className="text-gray-400 mb-2">
                Occupation
              </p>

              <h2 className="text-2xl font-bold">
                {user.occupation || "Not Added"}
              </h2>

            </div>

          </div>

        </div>

        {/* EMOTIONAL SECTION */}

        <div className="mt-14">

          <h2 className="text-3xl font-bold text-purple-400 mb-6">
            Recovery Goals
          </h2>

          <div className="bg-[#1E293B] rounded-2xl p-6 text-lg text-gray-300">

            {user.recoveryGoals ||
              "No recovery goals added yet."}

          </div>

        </div>

        {/* ADDICTIONS */}

        <div className="mt-14">

          <h2 className="text-3xl font-bold text-purple-400 mb-6">
            Selected Addictions
          </h2>

          <div className="flex flex-wrap gap-4">

            {(user.addictions || []).map(
              (item, index) => (

                <div
                  key={index}
                  className="bg-purple-600/20 border border-purple-500 px-5 py-3 rounded-2xl"
                >
                  {item}
                </div>

              )
            )}

          </div>

        </div>

      </div>

    </div>

  );
}

export default Profile;