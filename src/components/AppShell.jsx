import { NavLink } from 'react-router-dom';
export default function AppShell({ children }) {
  return (
    <div className="app-shell">
      <header className="topbar">
        <NavLink className="brand" to="/" aria-label="Petrowatts página inicial"><span className="brand-mark">P</span><span>Petrowatts</span></NavLink>
        <nav aria-label="Navegação principal"><NavLink to="/">Meu veículo</NavLink><NavLink to="/electricos">Elétricos</NavLink></nav>
      </header>
      <main>{children}</main>
    </div>
  );
}
