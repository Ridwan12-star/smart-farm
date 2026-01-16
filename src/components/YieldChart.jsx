export default function YieldChart({ data }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 mt-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">
        AI Yield Prediction 📊
      </h2>
      <p className="text-gray-600 mb-6">
        Estimated crop yield based on sensor data & weather
      </p>

      <div className="space-y-4">
        {data.map((item) => (
          <div key={item.crop}>
            <div className="flex justify-between mb-1">
              <span className="font-medium text-gray-700">{item.crop}</span>
              <span className="text-gray-600">{item.yield}%</span>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className="h-4 rounded-full bg-green-500 transition-all duration-500"
                style={{ width: `${item.yield}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
