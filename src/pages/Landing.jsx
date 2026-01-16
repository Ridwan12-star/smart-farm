import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();
  const [crop, setCrop] = useState("");
  const [location, setLocation] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!crop || !location) {
      alert("Please select a crop and enter location");
      return;
    }

    navigate("/dashboard", {
      state: { crop, location },
    });
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md"
      >
        <h1 className="text-3xl font-bold text-green-600 mb-6">
          Smart Farming Setup 🌱
        </h1>

        <label className="block mb-2 font-medium">Select Crop</label>
        <select
          value={crop}
          onChange={(e) => setCrop(e.target.value)}
          className="w-full p-2 border rounded mb-4"
        >
          <option value="">-- Choose Crop --</option>
          <option value="Maize">Maize</option>
          <option value="Rice">Rice</option>
          <option value="Cassava">Cassava</option>
        </select>

        <label className="block mb-2 font-medium">Farm Location</label>
        <input
          type="text"
          placeholder="e.g. Accra, Kumasi, Texas"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          className="w-full p-2 border rounded mb-6"
        />

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
        >
          Continue to Dashboard →
        </button>
      </form>
    </div>
  );
}
