import { ApiInfo } from '../types/rickandmorty';

interface Props {
  info: ApiInfo;
  pagina: number;
  setPagina: (pagina: number | ((prev: number) => number)) => void;
}

function Paginacao({ info, pagina, setPagina }: Props) {
  return (
    <div className="paginacao">
      <span className="pag-info">
        {info.count} personagens · Página {pagina} de {info.pages}
      </span>
      <div className="pag-botoes">
        <button
          className="btn-pag"
          disabled={!info.prev}
          onClick={() => setPagina(p => typeof p === 'number' ? p - 1 : p(pagina) - 1)}
        >
          ← Anterior
        </button>
        <button
          className={`btn-pag ${info.next ? 'proximo' : ''}`}
          disabled={!info.next}
          onClick={() => setPagina(p => typeof p === 'number' ? p + 1 : p(pagina) + 1)}
        >
          Próxima →
        </button>
      </div>
    </div>
  );
}

export default Paginacao;