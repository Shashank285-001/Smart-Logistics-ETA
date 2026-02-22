import { shipments } from "../mockData/shipments";
import { calculateRisk } from "../utils/riskEngine";

function ShipmentTable() {

  const weatherCondition = "Rain";

  return (
    <div className="bg-slate-900 mt-8 rounded-2xl border border-slate-700 overflow-hidden">

      <table className="w-full">
        <thead className="bg-slate-950">
          <tr className="text-gray-400 text-left">
            <th className="p-4">ID</th>
            <th>City</th>
            <th>Status</th>
            <th>ETA (hrs)</th>
            <th>Risk</th>
          </tr>
        </thead>

        <tbody>
          {shipments.map((ship) => {

            const risk = calculateRisk(ship, weatherCondition);

            // Row color logic
            const rowStyle =
              risk === "HIGH"
                ? "bg-red-500/10"
                : risk === "MEDIUM"
                ? "bg-orange-500/10"
                : "";

            return (
              <tr
                key={ship.id}
                className={`border-t border-slate-700 ${rowStyle}`}
              >
                <td className="p-4">{ship.id}</td>

                <td>{ship.city}</td>

                <td>{ship.status}</td>

                <td>{ship.etaHours}</td>

                {/* Risk Badge */}
                <td>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold
                      ${
                        risk === "HIGH"
                          ? "bg-red-500/20 text-red-400"
                          : risk === "MEDIUM"
                          ? "bg-orange-500/20 text-orange-300"
                          : "bg-green-500/20 text-green-400"
                      }
                    `}
                  >
                    {risk}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>

      </table>

    </div>
  );
}

export default ShipmentTable;
