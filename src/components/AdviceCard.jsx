export default function AdviceCard({ advice }) {
  const colors = {
    green: "bg-green-100 text-green-800",
    yellow: "bg-yellow-100 text-yellow-800",
    red: "bg-red-100 text-red-800",
  };

  return (
    <div className={`p-5 rounded-xl shadow ${colors[advice.color]}`}>
      <h2 className="text-xl font-bold mb-1">
        🌾 Advice: {advice.status}
      </h2>
      <p>{advice.message}</p>
    </div>
  );
}
