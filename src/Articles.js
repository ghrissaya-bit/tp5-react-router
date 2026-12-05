import { Link } from 'react-router-dom';

function Articles() {
  return (
    <>
      <h1>Liste des articles</h1>

      <p>Article 1</p>
      <Link to="/articles/1">Afficher Article 1</Link>

      <p>Article 2</p>
      <Link to="/articles/2">Afficher Article 2</Link>
    </>
  );
}

export default Articles;