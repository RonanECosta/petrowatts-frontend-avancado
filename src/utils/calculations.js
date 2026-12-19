export function calculateCombustionMonthlyCost(monthlyMileageKm, consumptionKmPerLiter, fuelPricePerLiter) {
  if (!monthlyMileageKm || !consumptionKmPerLiter || !fuelPricePerLiter) return null;
  return (monthlyMileageKm / consumptionKmPerLiter) * fuelPricePerLiter;
}
export function calculateElectricMonthlyCost(monthlyMileageKm, consumptionMjPerKm, electricPricePerKwh) {
  if (!monthlyMileageKm || !consumptionMjPerKm || !electricPricePerKwh) return null;
  return (monthlyMileageKm * (consumptionMjPerKm / 3.6) * electricPricePerKwh) / 0.8;
}
export function calculateMonthlySavings(combustionCost, electricCost) {
  if (combustionCost == null || electricCost == null) return null;
  return combustionCost - electricCost;
}
export function calculatePayback(exchangeCost, monthlySavings) {
  if (!exchangeCost || !monthlySavings || monthlySavings <= 0) return null;
  return exchangeCost / monthlySavings;
}
