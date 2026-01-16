export default function SensorCard({ name, value, unit }) {
  const getColor = () => {
    if (name === "Soil Moisture") return "bg-blue-100 text-blue-700";
    if (name === "Temperature") return "bg-red-100 text-red-700";
    return "bg-green-100 text-green-700";
  };

  const getIcon = () => {
    if (name === "Soil Moisture") return "💧";
    if (name === "Temperature") return "🌡️";
    return "🌱";
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-5 hover:shadow-lg transition">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold text-gray-700">{name}</h3>
        <span className="text-2xl">{getIcon()}</span>
      </div>

      <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getColor()}`}>
        Live
      </div>

      <div className="mt-4">
        <span className="text-4xl font-bold text-gray-800">{value}</span>
        <span className="ml-1 text-gray-500 text-lg">{unit}</span>
      </div>
    </div>
  );
}
