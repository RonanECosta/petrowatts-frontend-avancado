export const INFRASTRUCTURE_COST_ESTIMATE = 10000;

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
export function calculateInitialExchangeCost(electricPurchasePrice, fossilResaleValue, infrastructureCost = 0) {
  if (![electricPurchasePrice, fossilResaleValue, infrastructureCost].every(Number.isFinite)) return null;
  return electricPurchasePrice - fossilResaleValue + infrastructureCost;
}
export function calculatePayback(exchangeCost, monthlySavings) {
  if (!Number.isFinite(exchangeCost) || exchangeCost <= 0 || !Number.isFinite(monthlySavings) || monthlySavings <= 0) return null;
  return exchangeCost / monthlySavings;
}
