import { formatCurrency } from '../utils/formatters';
import { ProgressIndicator } from './FormControls';
import Tooltip from './Tooltip';

export default function VehicleCard({ vehicle, onSelect }) {
  return (
    <article className="vehicle-card">
      <div className="vehicle-visual" aria-hidden="true">
        {vehicle.imageUrl ? <img src={vehicle.imageUrl} alt="" loading="lazy" /> : <span>{vehicle.manufacturer.slice(0,1)}</span>}
      </div>
      <div className="vehicle-card-body">
        <p className="eyebrow">{vehicle.manufacturer}</p>
        <h3>{vehicle.model}</h3>
        <Tooltip text="Preço de compra estimado usado no cálculo de troca"><strong>{formatCurrency(vehicle.purchasePrice)}</strong></Tooltip>
        <div className="score-row"><span>Conforto</span><ProgressIndicator value={vehicle.comfortIndex} /></div>
        <div className="score-row"><span>Desempenho</span><ProgressIndicator value={vehicle.performanceIndex} /></div>
        <button type="button" className="primary-button" onClick={() => onSelect(vehicle.id)}>Comparar esta opção</button>
      </div>
    </article>
  );
}
