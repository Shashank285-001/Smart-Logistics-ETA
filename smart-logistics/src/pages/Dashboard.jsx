import DashboardLayout from "../layouts/DashboardLayout";
import StatCard from "../components/StatCard";
import ShipmentTable from "../components/ShipmentTable";
import ETAAlert from "../components/ETAAlert";
import MapView from "../components/MapView";
import { shipments } from "../mockData/shipments";
import { calculateRisk } from "../utils/riskEngine";
import RiskAlert from "../components/RiskAlert";
function Dashboard() {
  // Fake weather for hackathon demo
  const weatherCondition = "Rain";

  // Calculate high-risk shipments
  const highRiskCount = shipments.filter(
    (ship) => calculateRisk(ship, weatherCondition) === "HIGH",
  ).length;

  return (
    <DashboardLayout>
      {/* Heading */}
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-semibold">
          Logistics Intelligence Dashboard
        </h2>

        <span className="text-sm text-gray-400">Last Updated: Just Now</span>
      </div>

      {/* STAT CARDS */}
      <div className="grid grid-cols-4 gap-6 mt-8">
        <StatCard title="Active Shipments" value="128" color="text-cyan-400" />
        <StatCard
          title="High Risk Shipments"
          value={`${highRiskCount} ↑`}
          color="text-red-400"
        />

        <StatCard
          title="Cost Saved Today"
          value="$18K"
          color="text-yellow-400"
        />
        <RiskAlert riskCount={highRiskCount} />
      </div>
      <MapView />

      {/* SMART ALERT */}
      <ETAAlert />

      {/* TABLE */}
      <ShipmentTable />
    </DashboardLayout>
  );
}

export default Dashboard;
