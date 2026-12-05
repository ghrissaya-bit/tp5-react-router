import { useNavigate } from 'react-router-dom';

function About() {
  const navigate = useNavigate();

  function handleRetour() {
    navigate('/');
  }

  return (
    <>
      <h1>About us</h1>

      <button onClick={handleRetour}>
        Retour à l'accueil
      </button>
    </>
  );
}

export default About;