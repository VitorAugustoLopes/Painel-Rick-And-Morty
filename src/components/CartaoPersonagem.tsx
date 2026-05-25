import { memo } from 'react';
import { Personagem } from '../types/rickandmorty';
import { useFavoritos } from '../contexts/FavoritosContext';

interface Props {
  personagem: Personagem;
  onClick?: () => void;
}

const CartaoPersonagem = memo(function CartaoPersonagem({ personagem, onClick }: Props) {
  const { toggleFavorito, isFavorito } = useFavoritos();
  const favoritado = isFavorito(personagem.id);

  const classeBadge =
    personagem.status === "Alive"
      ? "badge-alive"
      : personagem.status === "Dead"
      ? "badge-dead"
      : "badge-unknown";

  return (
    <div className={`card ${favoritado ? 'card-favorito' : ''}`} onClick={onClick}>
      <button
        className={`btn-fav ${favoritado ? 'ativo' : ''}`}
        onClick={(e) => {
          e.stopPropagation();
          toggleFavorito(personagem.id);
        }}
      >
        {favoritado ? '❤️' : '🤍'}
      </button>
      <img src={personagem.image} alt={personagem.name} className="card-img" />
      <div className="card-body">
        <h3 className="card-nome">{personagem.name}</h3>
        <p className="card-especie">{personagem.species}</p>
        <span className={`badge ${classeBadge}`}>{personagem.status}</span>
      </div>
    </div>
  );
});

export default CartaoPersonagem;