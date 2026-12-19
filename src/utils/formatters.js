export function formatCurrency(value) {
  if (value == null || !Number.isFinite(Number(value))) return '-';
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
}
