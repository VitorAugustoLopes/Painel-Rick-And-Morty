import { createContext, ReactNode, useContext, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface TemaContextType {
  tema: 'claro' | 'escuro';
  toggleTema: () => void;
}

const TemaContext = createContext<TemaContextType | null>(null);

export function TemaProvider({ children }: { children: ReactNode }) {
  const [tema, setTema] = useLocalStorage<'claro' | 'escuro'>('tema', 'escuro');

  function toggleTema() {
    setTema(prev => (prev === 'claro' ? 'escuro' : 'claro'));
  }

  useEffect(() => {
    document.body.className = tema === 'claro' ? 'tema-claro' : 'tema-escuro';
  }, [tema]);

  return (
    <TemaContext.Provider value={{ tema, toggleTema }}>
      {children}
    </TemaContext.Provider>
  );
}

export function useTema() {
  const context = useContext(TemaContext);
  if (!context) {
    throw new Error('useTema deve ser usado dentro do TemaProvider');
  }
  return context;
}