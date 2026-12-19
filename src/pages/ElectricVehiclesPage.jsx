import { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import FeedbackMessage from '../components/FeedbackMessage';
import SearchBox from '../components/SearchBox';
import VehicleCard from '../components/VehicleCard';
import useLocalData from '../hooks/useLocalData';

export default function ElectricVehiclesPage() {
  const { data, loading, error } = useLocalData();
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const filtered = useMemo(() => {
    if (!data) return [];
    const term = search.trim().toLowerCase();
    return term ? data.electricVehicles.filter((vehicle) => `${vehicle.manufacturer} ${vehicle.model}`.toLowerCase().includes(term)) : data.electricVehicles;
  }, [data, search]);
  if (loading) return <FeedbackMessage type="loading" title="Carregando opções" message="Preparando veículos elétricos..." />;
  if (error) return <FeedbackMessage type="error" title="Erro ao carregar opções" message={error} />;
  return (
    <section className="page">
      <div className="section-heading"><div><p className="eyebrow">Opções elétricas</p><h1>Escolha uma alternativa</h1></div><SearchBox value={search} onChange={setSearch} /></div>
      {location.state?.message && <FeedbackMessage type="info" message={location.state.message} />}
      {filtered.length === 0 ? <FeedbackMessage type="empty" title="Nenhum item encontrado" message="Tente outra marca ou modelo." /> : (
        <div className="vehicle-grid">{filtered.map((vehicle) => <VehicleCard key={vehicle.id} vehicle={vehicle} onSelect={(vehicleId) => navigate(`/dashboard/${vehicleId}`)} />)}</div>
      )}
    </section>
  );
}
