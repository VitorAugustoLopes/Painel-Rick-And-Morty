import { useState, useMemo, useCallback } from 'react';
import CartaoPersonagem from './components/CartaoPersonagem';
import BarraBusca from './components/BarraBusca';
import BotoesStatus from './components/BotoesStatus';
import Paginacao from './components/Paginacao';
import { useFetch } from './hooks/useFetch';
import { useDebounce } from './hooks/useDebounce';
import { useFavoritos } from './contexts/FavoritosContext';
import { useTema } from './contexts/TemaContext';
import { Personagem, RespostaAPI, FiltroStatus, ApiInfo } from './types/rickandmorty';
import './App.css';

function App() {
  const [pagina, setPagina] = useState<number>(1);
  const [busca, setBusca] = useState<string>('');
  const [filtroStatus, setFiltroStatus] = useState<FiltroStatus>('all');
  const [personagemSelecionado, setPersonagemSelecionado] = useState<Personagem | null>(null);

  const buscaDebounced = useDebounce(busca, 400);
  const { totalFavoritos, favoritos } = useFavoritos();
  const { tema, toggleTema } = useTema();

  const urlApi = useMemo(() => {
    if (filtroStatus === 'favorites') {
      return favoritos.length > 0 ? `https://rickandmortyapi.com/api/character/${JSON.stringify(favoritos)}` : '';
    }
    return `https://rickandmortyapi.com/api/character?page=${pagina}${filtroStatus !== 'all' ? `&status=${filtroStatus}` : ''}`;
  }, [pagina, filtroStatus, favoritos]);

  const { dados, loading, erro } = useFetch<RespostaAPI | Personagem | Personagem[]>(urlApi);

  const handleFiltroChange = useCallback((novoStatus: FiltroStatus) => {
    setFiltroStatus(novoStatus);
    setPagina(1);
  }, []);

  const listaBruta = useMemo<Personagem[]>(() => {
    if (!dados) return [];
    if (Array.isArray(dados)) return dados;
    if ('results' in dados) return dados.results;
    return [dados as Personagem];
  }, [dados]);

  const infoPaginacao = useMemo<ApiInfo | null>(() => {
    if (dados && 'info' in dados) return (dados as RespostaAPI).info;
    return null;
  }, [dados]);

  const personagensFiltrados = useMemo(() => {
    return listaBruta.filter((p) => p.name.toLowerCase().includes(buscaDebounced.toLowerCase()));
  }, [listaBruta, buscaDebounced]);

  return (
    <div className={`app ${tema}`}>
      <header className="header">
        <div>
          <h1>🧬 Painel de Personagens</h1>
          <p className="subtitulo">Rick and Morty API · useFetch + useDebounce + Context</p>
        </div>
        <div className="acoes-header">
          <button className="btn-tema" onClick={toggleTema}>{tema === 'claro' ? '🌙 Escuro' : '☀️ Claro'}</button>
          <div className="contador">{filtroStatus === 'favorites' ? `${personagensFiltrados.length} favoritos` : infoPaginacao ? `${infoPaginacao.count} personagens` : '—'}</div>
          {totalFavoritos > 0 && <span className="badge-favoritos">❤️ {totalFavoritos} salvos</span>}
        </div>
      </header>

      <div className="controles">
        <BarraBusca busca={busca} onChange={setBusca} filtroStatus={filtroStatus} />
        <BotoesStatus filtroStatus={filtroStatus} onFiltroChange={handleFiltroChange} />
      </div>

      {loading && <p className="status loading">⏳ Carregando...</p>}
      {erro && filtroStatus !== 'favorites' && <p className="status erro">❌ {erro}</p>}

      {!loading && (
        <div className="grid">
          {personagensFiltrados.map((p) => (
            <CartaoPersonagem key={p.id}   personagem={p} onClick={() => setPersonagemSelecionado(p)} />
          ))}
        </div>
      )}

      {infoPaginacao && !loading && <Paginacao info={infoPaginacao} pagina={pagina} setPagina={setPagina} />}

      {personagemSelecionado && (
        <div className="modal-overlay" onClick={() => setPersonagemSelecionado(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <img src={personagemSelecionado.image} alt={personagemSelecionado.name} className="modal-img" />
            <h2>{personagemSelecionado.name}</h2>
            <p><strong>Status:</strong> {personagemSelecionado.status}</p>
            <p><strong>Espécie:</strong> {personagemSelecionado.species}</p>
            <p><strong>Origem:</strong> {personagemSelecionado.origin.name}</p>
            <p><strong>Localização:</strong> {personagemSelecionado.location.name}</p>
            <p><strong>Episódios:</strong> {personagemSelecionado.episode.length}</p>
            <button className="btn-fechar" onClick={() => setPersonagemSelecionado(null)}>Fechar</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;