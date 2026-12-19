export function validateUsage({ monthlyMileageKm, stateCode, vehicleId }) {
  const errors = {};
  if (!Number.isFinite(Number(monthlyMileageKm)) || Number(monthlyMileageKm) <= 0) {
    errors.monthlyMileageKm = 'Informe uma rodagem mensal maior que zero.';
  }
  if (!stateCode) errors.stateCode = 'Selecione uma UF.';
  if (!vehicleId) errors.vehicleId = 'Selecione o veículo atual.';
  return errors;
}
