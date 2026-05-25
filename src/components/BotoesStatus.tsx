import { memo } from 'react';
import { FiltroStatus } from '../types/rickandmorty';

interface Props {
  filtroStatus: FiltroStatus;
  onFiltroChange: (status: FiltroStatus) => void;
}

const BotoesStatus = memo(function BotoesStatus({ filtroStatus, onFiltroChange }: Props) {
  const opcoes: { id: FiltroStatus; label: string }[] = [
    { id: 'all', label: 'Todos' },
    { id: 'alive', label: 'Alive' },
    { id: 'dead', label: 'Dead' },
    { id: 'unknown', label: 'Unknown' },
    { id: 'favorites', label: '💖 Meus Favoritos' }
  ];

  return (
    <div className="filtros">
      {opcoes.map((opt) => (
        <button
          key={opt.id}
          className={`btn-filtro ${filtroStatus === opt.id ? 'ativo' : ''}`}
          onClick={() => onFiltroChange(opt.id)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
});

export default BotoesStatus;