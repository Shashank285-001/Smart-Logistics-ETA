function StatCard({ title, value, color }) {
  return (
    <div
      className="
      relative
      bg-white/5
      backdrop-blur-lg
      border border-white/10
      rounded-2xl
      p-6
      shadow-2xl
      hover:scale-105
      transition
      duration-300
      "
    >
      {/* subtle glow */}
      <div className="absolute inset-0 rounded-2xl bg-cyan-500/5 blur-xl"></div>

      <p className="text-gray-400 relative">{title}</p>

      <h3 className={`text-3xl font-bold mt-2 relative ${color}`}>
        {value}
      </h3>
    </div>
  );
}

export default StatCard;
