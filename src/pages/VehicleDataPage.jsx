import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FeedbackMessage from '../components/FeedbackMessage';
import { FormField } from '../components/FormControls';
import useLocalData from '../hooks/useLocalData';
import useVehicleUsage from '../hooks/useVehicleUsage';
import { calculateCombustionMonthlyCost } from '../utils/calculations';
import { formatCurrency } from '../utils/formatters';
import { validateUsage } from '../utils/validation';

export default function VehicleDataPage() {
  const { data, loading, error } = useLocalData();
  const [usage, setUsage] = useVehicleUsage();
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  if (loading) return <FeedbackMessage type="loading" title="Carregando dados" message="Preparando opções locais..." />;
  if (error) return <FeedbackMessage type="error" title="Erro ao carregar" message={error} />;

  const selectedVehicle = data.fossilVehicles.find((item) => item.id === usage.vehicleId);
  const selectedTariff = data.tariffs.find((item) => item.stateCode === usage.stateCode);

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validateUsage(usage);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length || !selectedVehicle || !selectedTariff) return;
    const cost = calculateCombustionMonthlyCost(Number(usage.monthlyMileageKm), selectedVehicle.consumptionKmPerLiter, selectedTariff.fuelPricePerLiter);
    setUsage({ ...usage, monthlyCost: cost });
  };

  return (
    <section className="page vehicle-page">
      <div className="intro-panel">
        <p className="eyebrow">Simulador Petrowatts</p>
        <h1>Quanto custa manter seu veículo atual?</h1>
        <p>Informe a rodagem mensal, o veículo e a UF para estimar o custo com combustível.</p>
      </div>
      <form className="vehicle-form" onSubmit={handleSubmit} noValidate>
        <FormField label="Rodagem mensal" hint="Quilômetros por mês" error={errors.monthlyMileageKm}>
          <input type="number" min="1" value={usage.monthlyMileageKm} onChange={(event) => setUsage({ ...usage, monthlyMileageKm: event.target.value })} placeholder="Ex.: 1200" />
        </FormField>
        <FormField label="Veículo atual" error={errors.vehicleId}>
          <select value={usage.vehicleId} onChange={(event) => setUsage({ ...usage, vehicleId: event.target.value })}>
            <option value="">Selecione</option>
            {data.fossilVehicles.map((vehicle) => <option key={vehicle.id} value={vehicle.id}>{vehicle.manufacturer} {vehicle.model} - {vehicle.consumptionKmPerLiter} km/L</option>)}
          </select>
        </FormField>
        <FormField label="UF" error={errors.stateCode}>
          <select value={usage.stateCode} onChange={(event) => setUsage({ ...usage, stateCode: event.target.value })}>
            <option value="">Selecione</option>
            {data.tariffs.map((tariff) => <option key={tariff.stateCode} value={tariff.stateCode}>{tariff.stateCode}</option>)}
          </select>
        </FormField>
        <button type="submit" className="primary-button">Calcular custo mensal</button>
      </form>
      {usage.monthlyCost != null && (
        <div className="result-panel">
          <FeedbackMessage type="success" title="Custo mensal estimado" message={formatCurrency(usage.monthlyCost)} />
          <button type="button" className="secondary-button" onClick={() => navigate('/electricos')}>Ver opções elétricas</button>
        </div>
      )}
    </section>
  );
}
