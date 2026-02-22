function ETAAlert() {
  return (
    <div className="mt-8 bg-gradient-to-r from-red-500/20 to-orange-500/10 
                    border border-red-500 rounded-2xl p-6 shadow-lg">

      {/* Top Row */}
      <div className="flex items-center justify-between">

        <div className="flex items-center gap-3">
          <span className="text-2xl">⚠️</span>

          <h3 className="text-xl font-semibold text-red-400">
            High Risk Detected
          </h3>
        </div>

        {/* Risk Badge */}
        <span className="bg-red-500/20 text-red-300 px-3 py-1 rounded-full text-sm">
          Delay Probability: 87%
        </span>

      </div>


      {/* Message */}
      <p className="text-gray-300 mt-3">
        12 shipments are likely to miss their ETA due to 
        <span className="text-red-300 font-medium"> severe weather conditions </span>
        on the Western freight corridor.
      </p>


      {/* Suggested Action */}
      <div className="mt-4 text-sm text-orange-300">
        👉 Suggested Action: Reroute via NH48 to avoid congestion.
      </div>

    </div>
  );
}

export default ETAAlert;
