import { useNavigate } from 'react-router-dom';
import electricVehiclesImage from '../assets/img/veiculos-eletricos.png';

export default function IntroductionPage() {
  const navigate = useNavigate();

  return (
    <section className="page intro-page">
      <div className="intro-copy">
        <p className="eyebrow">PetroWatts - Introdução</p>
        <h1>Ainda usa combustível fóssil?</h1>
        <p>
          Carros elétricos são a nova realidade. Mais tecnológicos, potentes,
          silenciosos e confortáveis, eles vieram para ficar. O que ainda impede
          muitos consumidores de fazer essa escolha é a questão econômica. Será
          que vale a pena? Será que compensa? Quanto vai aliviar (ou pesar) no
          seu bolso?
        </p>
        <p>
          Venha com a gente e veja que, apesar do gasto inicial, sempre existe
          economia. E mesmo se demorar para compensar financeiramente, saiba que
          desde já você estará fazendo do mundo um lugar melhor.
        </p>
        <img
          className="intro-vehicles-image"
          src={electricVehiclesImage}
          alt="Cinco veículos elétricos alinhados sobre um grafismo verde."
        />
        <button className="primary-button" type="button" onClick={() => navigate('/veiculo-atual')}>
          Iniciar
        </button>
      </div>
    </section>
  );
}
