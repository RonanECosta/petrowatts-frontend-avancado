import { Link } from 'react-router-dom';
export default function NotFoundPage() {
  return <section className="page not-found"><p className="eyebrow">Erro 404</p><h1>Página não encontrada</h1><p>O endereço acessado não pertence ao Petrowatts.</p><Link className="primary-button" to="/">Voltar ao início</Link></section>;
}
