import { formatCurrency } from '../utils/formatters';
import { ProgressIndicator } from './FormControls';

export default function ComparisonSummary({ comparison }) {
  const payback = comparison.paybackMonths == null ? 'Não aplicável' : `${comparison.paybackMonths.toFixed(1)} meses`;
  return (
    <section className="comparison-grid" aria-label="Resumo da comparação">
      <article className="metric-card"><span>Custo atual</span><strong>{formatCurrency(comparison.combustionMonthlyCost)}</strong><small>por mês</small></article>
      <article className="metric-card accent"><span>Custo elétrico</span><strong>{formatCurrency(comparison.electricMonthlyCost)}</strong><small>por mês</small></article>
      <article className="metric-card"><span>Economia</span><strong>{formatCurrency(comparison.monthlySavings)}</strong><small>por mês</small></article>
      <article className="metric-card"><span>Payback estimado</span><strong>{payback}</strong><small>para recuperar o investimento</small></article>
      <article className="metric-card score-card"><span>Conforto</span><ProgressIndicator value={comparison.comfortIndex} /></article>
      <article className="metric-card score-card"><span>Desempenho</span><ProgressIndicator value={comparison.performanceIndex} /></article>
    </section>
  );
}
