export default function SearchBox({ value, onChange }) {
  return (
    <label className="search-box">
      <span className="sr-only">Buscar veículo elétrico</span>
      <input type="search" value={value} onChange={(event) => onChange(event.target.value)} placeholder="Buscar por marca ou modelo" />
    </label>
  );
}
