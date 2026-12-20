import { Link, NavLink, useLocation } from 'react-router-dom';
import useVehicleUsage from '../hooks/useVehicleUsage';

export default function AppShell({ children }) {
  const [usage] = useVehicleUsage();
  const location = useLocation();
  const savedUsage = sessionStorage.getItem('petrowatts-usage');
  const savedElectricVehicleId = savedUsage
    ? JSON.parse(savedUsage).electricVehicleId
    : '';
  const selectedElectricVehicleId = usage.electricVehicleId || savedElectricVehicleId;
  const dashboardPath = selectedElectricVehicleId
    ? `/dashboard/${selectedElectricVehicleId}`
    : '/electricos';
  const isDashboard = location.pathname.startsWith('/dashboard/');

  return (
    <div className="app-shell">
      <header className="topbar">
        <Link className="brand" to="/" aria-label="Petrowatts página inicial">
          <span className="brand-mark" aria-hidden="true">⚡</span>
          <span>PetroWatts</span>
        </Link>
      </header>
      <main>{children}</main>
      <nav className="bottom-nav" aria-label="Etapas do simulador">
        <NavLink end to="/">INTRODUÇÃO</NavLink>
        <NavLink to="/veiculo-atual">VEÍCULO ATUAL</NavLink>
        <NavLink to="/electricos">VEÍCULO ELÉTRICO</NavLink>
        <Link className={isDashboard ? 'active' : ''} to={dashboardPath}>DASHBOARD</Link>
      </nav>
    </div>
  );
}
