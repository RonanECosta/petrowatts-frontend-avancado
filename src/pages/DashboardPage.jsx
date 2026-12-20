import { Link, useParams } from 'react-router-dom';
import ComparisonSummary from '../components/ComparisonSummary';
import FeedbackMessage from '../components/FeedbackMessage';
import useLocalData from '../hooks/useLocalData';
import useVehicleUsage from '../hooks/useVehicleUsage';
import { calculateCombustionMonthlyCost, calculateElectricMonthlyCost, calculateMonthlySavings, calculatePayback } from '../utils/calculations';

export default function DashboardPage() {
    const { veiculoId } = useParams();
    const { data, loading, error } = useLocalData();
    const [usage] = useVehicleUsage();
    if (loading) return <FeedbackMessage type="loading" title="Montando comparação" message="Calculando resultados locais..." />;
    if (error) return <FeedbackMessage type="error" title="Erro ao carregar comparação" message={error} />;
    const fossilVehicle = data.fossilVehicles.find((vehicle) => vehicle.id === usage.veiculoId);
    const electricVehicle = data.electricVehicles.find((vehicle) => vehicle.id === veiculoId);
    const tariff = data.tariffs.find((item) => item.stateCode === usage.stateCode);
    if (!fossilVehicle || !electricVehicle || !usage.monthlyMileageKm) return (
        <section className="page"><FeedbackMessage type="empty" title="Dados insuficientes" message="Informe o veículo atual e a rodagem antes de abrir o dashboard." /><Link className="secondary-button" to="/veiculo-atual">Informar meus dados</Link></section>
    );
    if (!tariff || !Number.isFinite(Number(tariff.electricPricePerKwh)) || Number(tariff.electricPricePerKwh) <= 0) return (
        <section className="page">
            <FeedbackMessage type="empty" title={`Tarifa elétrica indisponível para ${usage.stateCode}`} message="Ainda não há preço de energia cadastrado para esta UF. O valor do combustível está disponível, mas a comparação elétrica não pode ser calculada." />
            <Link className="secondary-button" to="/veiculo-atual">Alterar UF</Link>
        </section>
    );
    const combustion = calculateCombustionMonthlyCost(Number(usage.monthlyMileageKm), fossilVehicle.consumptionKmPerLiter, tariff.fuelPricePerLiter);
    const electric = calculateElectricMonthlyCost(Number(usage.monthlyMileageKm), electricVehicle.consumptionMjPerKm, tariff.electricPricePerKwh);
    const savings = calculateMonthlySavings(combustion, electric);
    const payback = calculatePayback(electricVehicle.purchasePrice, savings);
    return (
        <section className="page dashboard-page">
            <div className="dashboard-heading"><div><p className="eyebrow">Comparativo mensal</p><h1>{fossilVehicle.model} para {electricVehicle.manufacturer} {electricVehicle.model}</h1></div><Link className="secondary-button" to="/veiculos-eletricos">Alterar opção</Link></div>
            <ComparisonSummary comparison={{ combustionMonthlyCost: combustion, electricMonthlyCost: electric, monthlySavings: savings, paybackMonths: payback, comfortIndex: electricVehicle.comfortIndex, performanceIndex: electricVehicle.performanceIndex }} />
        </section>
    );
}
