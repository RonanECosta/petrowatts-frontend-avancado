import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import FeedbackMessage from '../components/FeedbackMessage';
import { FormField } from '../components/FormControls';
import useLocalData from '../hooks/useLocalData';
import useVehicleUsage from '../hooks/useVehicleUsage';
import { calculateCombustionMonthlyCost } from '../utils/calculations';
import { formatCurrency } from '../utils/formatters';
import { validateUsage } from '../utils/validation';

const BRAZILIAN_STATES = [
    ['AC', 'Acre'],
    ['AL', 'Alagoas'],
    ['AP', 'Amapá'],
    ['AM', 'Amazonas'],
    ['BA', 'Bahia'],
    ['CE', 'Ceará'],
    ['DF', 'Distrito Federal'],
    ['ES', 'Espírito Santo'],
    ['GO', 'Goiás'],
    ['MA', 'Maranhão'],
    ['MT', 'Mato Grosso'],
    ['MS', 'Mato Grosso do Sul'],
    ['MG', 'Minas Gerais'],
    ['PA', 'Pará'],
    ['PB', 'Paraíba'],
    ['PR', 'Paraná'],
    ['PE', 'Pernambuco'],
    ['PI', 'Piauí'],
    ['RJ', 'Rio de Janeiro'],
    ['RN', 'Rio Grande do Norte'],
    ['RS', 'Rio Grande do Sul'],
    ['RO', 'Rondônia'],
    ['RR', 'Roraima'],
    ['SC', 'Santa Catarina'],
    ['SP', 'São Paulo'],
    ['SE', 'Sergipe'],
    ['TO', 'Tocantins'],
];

function formatTariffPrice(value, unit) {
    const price = Number(value);
    if (value == null || value === '' || !Number.isFinite(price)) return 'Indisponível';
    return `R$ ${price.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 3 })} / ${unit}`;
}

export default function VehicleDataPage() {
    const { data, loading, error } = useLocalData();
    const [usage, setUsage] = useVehicleUsage();
    const [errors, setErrors] = useState({});
    const navigate = useNavigate();

    if (loading) return <FeedbackMessage type="loading" title="Carregando dados" message="Preparando opções locais..." />;
    if (error) return <FeedbackMessage type="error" title="Erro ao carregar" message={error} />;

    const selectedVehicle = data.fossilVehicles.find((item) => item.id === usage.veiculoId);
    const selectedTariff = data.tariffs.find((item) => item.stateCode === usage.stateCode);

    const updateUsage = (changes) => {
        setUsage((current) => ({ ...current, ...changes, monthlyCost: null }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        const nextErrors = validateUsage(usage);
        if (!Object.keys(nextErrors).length && !selectedTariff?.fuelPricePerLiter) {
            nextErrors.stateCode = `Ainda não há preço de combustível cadastrado para ${usage.stateCode}.`;
        }
        setErrors(nextErrors);
        if (Object.keys(nextErrors).length || !selectedVehicle || !selectedTariff?.fuelPricePerLiter) return;
        const cost = calculateCombustionMonthlyCost(Number(usage.monthlyMileageKm), selectedVehicle.consumptionKmPerLiter, selectedTariff.fuelPricePerLiter);
        setUsage((current) => ({ ...current, monthlyCost: cost }));
    };

    return (
        <section className="page vehicle-page">
            <form className="vehicle-form" onSubmit={handleSubmit} noValidate>
                <div className="form-heading">
                    <p className="eyebrow">Veículo atual</p>
                    <h1>Dados do seu veículo atual</h1>
                    <p>Informe o modelo, quanto você roda por mês e o estado onde usa o veículo.</p>
                </div>
                <div className="usage-fields">
                    <FormField label="Veículo atual (combustível fóssil)" error={errors.veiculoId}>
                        <select value={usage.veiculoId} onChange={(event) => updateUsage({ veiculoId: event.target.value })}>
                            <option value="">Selecione o veículo</option>
                            {data.fossilVehicles.map((vehicle) => <option key={vehicle.id} value={vehicle.id}>{vehicle.manufacturer} {vehicle.model} ({vehicle.year}) - {vehicle.consumptionKmPerLiter} km/L</option>)}
                        </select>
                    </FormField>
                    <FormField label="Rodagem mensal" hint="Quilômetros por mês" error={errors.monthlyMileageKm}>
                        <input type="number" min="1" value={usage.monthlyMileageKm} onChange={(event) => updateUsage({ monthlyMileageKm: event.target.value })} placeholder="Ex.: 1.000" />
                    </FormField>
                    <FormField label="UF" error={errors.stateCode}>
                        <select value={usage.stateCode} onChange={(event) => updateUsage({ stateCode: event.target.value })}>
                            <option value="">Selecione o estado</option>
                            {BRAZILIAN_STATES.map(([stateCode, stateName]) => <option key={stateCode} value={stateCode}>{stateName} ({stateCode})</option>)}
                        </select>
                    </FormField>
                </div>
                {usage.stateCode && !selectedTariff?.fuelPricePerLiter && (
                    <p className="tariff-note" role="status">
                        A UF {usage.stateCode} não possui preço local de combustível para calcular o custo.
                    </p>
                )}
                <button type="submit" className="primary-button">Calcular</button>
                {usage.monthlyCost != null && selectedVehicle && (
                    <section className="cost-estimate" aria-live="polite">
                        <p className="eyebrow">Estimativa mensal</p>
                        <div className="cost-cards">
                            <article className="cost-card">
                                <span>Rodagem</span>
                                <strong>{Number(usage.monthlyMileageKm).toLocaleString('pt-BR')} km</strong>
                            </article>
                            <article className="cost-card">
                                <span>Combustível estimado</span>
                                <strong>{(Number(usage.monthlyMileageKm) / selectedVehicle.consumptionKmPerLiter).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} L</strong>
                            </article>
                            <article className="cost-card cost-card-highlight">
                                <span>Custo mensal estimado</span>
                                <strong>{formatCurrency(usage.monthlyCost)}</strong>
                            </article>
                            <article className="cost-card">
                                <span>Preço combustível ({usage.stateCode})</span>
                                <strong>{formatTariffPrice(selectedTariff?.fuelPricePerLiter, 'L')}</strong>
                            </article>
                            <article className="cost-card">
                                <span>Preço energia elétrica ({usage.stateCode})</span>
                                <strong>{formatTariffPrice(selectedTariff?.electricPricePerKwh, 'kWh')}</strong>
                            </article>
                        </div>
                        <button type="button" className="primary-button" onClick={() => navigate('/veiculos-eletricos')}>
                            Ver veículos elétricos
                        </button>
                    </section>
                )}
            </form>
        </section>
    );
}
