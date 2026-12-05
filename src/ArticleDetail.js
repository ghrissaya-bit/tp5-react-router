
import { useParams, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';

function ArticleDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    console.log("ID de l'article :", id);
  }, [id]);

  function handleDeleteAndRedirect() {
    console.log("Article supprimé !");
    navigate('/articles');
  }

  return (
    <>
      <h1>Détails de l'article {id}</h1>

      <button onClick={handleDeleteAndRedirect}>
        Supprimer l'Article
      </button>
    </>
  );
}

export default ArticleDetail;
