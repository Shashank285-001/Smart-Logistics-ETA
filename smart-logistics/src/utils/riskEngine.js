export const calculateRisk = (shipment, weatherCondition) => {

  let score = 0;

  if (weatherCondition === "Rain") score += 50;
  if (shipment.status === "Delayed") score += 40;
  if (shipment.etaHours > 48) score += 20;

  if (score >= 70) return "HIGH";
  if (score >= 40) return "MEDIUM";

  return "LOW";
};
