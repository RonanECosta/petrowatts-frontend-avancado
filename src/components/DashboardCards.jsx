import { formatCurrency } from '../utils/formatters';
import { ProgressIndicator } from './FormControls';
import Tooltip from './Tooltip';

function VehicleDetailsCard({ comparison }) {
    const accessories = Array.isArray(comparison.accessories) ? comparison.accessories : [];

    return (
        <article className="metric-card vehicle-photo-card">
            {comparison.imageUrl ? (
                <img src={comparison.imageUrl} alt={`Foto de ${comparison.manufacturer} ${comparison.model}`} />
            ) : (
                <p className="vehicle-photo-placeholder">Imagem do veículo indisponível</p>
            )}
            <span className="vehicle-photo-name">{comparison.manufacturer} {comparison.model}</span>
            <span className="vehicle-details-title">Conforto, desempenho e acessórios</span>
            <div className="vehicle-indicators">
                <div className="vehicle-indicator"><span>Conforto</span><ProgressIndicator value={comparison.comfortIndex} /></div>
                <div className="vehicle-indicator"><span>Desempenho</span><ProgressIndicator value={comparison.performanceIndex} /></div>
            </div>
            <span className="vehicle-accessories-title">Acessórios</span>
            {accessories.length ? (
                <ul className="accessory-list">
                    {accessories.map((accessory) => (
                        <li key={accessory.id}>
                            <span>{accessory.name}</span>
                            <strong>{Number(accessory.value).toLocaleString('pt-BR', { maximumFractionDigits: 2 })}</strong>
                        </li>
                    ))}
                </ul>
            ) : (
                <small>Nenhum acessório cadastrado.</small>
            )}
        </article>
    );
}

function InitialCostCard({ comparison }) {
    return (
        <article className="metric-card initial-cost-card">
            <Tooltip text="O custo inicial é calculado pela compra do elétrico menos a revenda do veículo atual. Quando necessária, soma-se uma estimativa de R$ 10.000 para a infraestrutura.">
                <span>{comparison.exchangeCost < 0 ? 'Saldo inicial estimado' : 'Custo inicial estimado'}</span>
            </Tooltip>
            <strong>{formatCurrency(comparison.exchangeCost)}</strong>
            <div className="initial-cost-breakdown">
                <small>Aquisição veículo elétrico: {formatCurrency(comparison.electricPurchasePrice)}</small>
                <small>Revenda veículo atual: {formatCurrency(comparison.fossilResaleValue)}</small>
                <small>Infraestrutura de recarga: {formatCurrency(comparison.infrastructureCost)}</small>
            </div>
        </article>
    );
}

function MonthlyCostCard({ title, value, variant }) {
    const className = variant ? `metric-card ${variant}` : 'metric-card';

    return (
        <article className={className}>
            <span>{title}</span>
            <strong>{formatCurrency(value)}</strong>
            <small>por mês</small>
        </article>
    );
}

function PaybackCard({ comparison }) {
    const payback = comparison.paybackMonths == null ? 'Não aplicável' : `${comparison.paybackMonths.toFixed(1)} meses`;
    const reason = comparison.exchangeCost <= 0
        ? 'a revenda cobre o custo líquido'
        : comparison.monthlySavings <= 0
            ? 'não há economia mensal positiva'
            : 'para recuperar o investimento';

    return (
        <article className="metric-card">
            <span>Payback estimado</span>
            <strong>{payback}</strong>
            <small>{reason}</small>
        </article>
    );
}

export default function DashboardCards({ comparison }) {
    return (
        <section className="comparison-grid" aria-label="Resumo da comparação">
            <VehicleDetailsCard comparison={comparison} />
            <InitialCostCard comparison={comparison} />
            <MonthlyCostCard
                title="Gasto com veículo atual"
                value={comparison.combustionMonthlyCost}
                variant="cost-card-highlight"
            />
            <MonthlyCostCard
                title="Gasto com veículo elétrico"
                value={comparison.electricMonthlyCost}
                variant="accent"
            />
            <MonthlyCostCard title="Economia na troca" value={comparison.monthlySavings} />
            <PaybackCard comparison={comparison} />
        </section>
    );
}
