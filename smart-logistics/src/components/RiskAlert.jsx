function RiskAlert({ riskCount }) {

  if (riskCount === 0) return null;

  return (
    <div className="relative mt-8">

      {/* Glow Effect */}
      <div className="absolute inset-0 bg-red-500 opacity-20 blur-xl animate-pulse rounded-2xl"></div>

      {/* Alert Card */}
      <div className="relative bg-red-500/10 border border-red-500 
                      rounded-2xl p-6 shadow-xl">

        <div className="flex items-center justify-between">

          {/* Left */}
          <div className="flex items-center gap-4">

            {/* Animated Icon */}
            <span className="text-3xl animate-bounce">
              ⚠️
            </span>

            <div>
              <h3 className="text-xl font-semibold text-red-400">
                High Risk Shipments Detected
              </h3>

              <p className="text-gray-300 mt-1">
                {riskCount} shipments may miss their ETA due to weather disruptions.
              </p>
            </div>
          </div>

          {/* Risk Counter */}
          <div className="text-3xl font-bold text-red-400 animate-pulse">
            {riskCount}
          </div>

        </div>
      </div>

    </div>
  );
}

export default RiskAlert;
