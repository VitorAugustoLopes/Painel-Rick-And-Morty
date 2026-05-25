import { useEffect, useRef } from 'react';

interface Props {
  busca: string;
  onChange: (valor: string) => void;
  filtroStatus: string;
}

function BarraBusca({ busca, onChange, filtroStatus }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, [filtroStatus]);

  return (
    <input
      ref={inputRef}
      type="text"
      className="campo-busca"
      placeholder="🔍 Buscar por nome..."
      value={busca}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

export default BarraBusca;