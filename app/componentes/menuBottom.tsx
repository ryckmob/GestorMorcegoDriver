'use client';

import { Home, Fuel, BarChart3, Target } from 'lucide-react';
import { useEffect } from 'react';

const abas = [
  { id: 'hoje', label: 'Início', icon: Home },
  { id: 'abastecimento', label: 'Combustível', icon: Fuel },
  { id: 'relatorio', label: 'Relatório', icon: BarChart3 },
  { id: 'metas', label: 'Metas', icon: Target },
];

type Props = {
  aba: string;
  setAba: (aba: string) => void;
};

export default function BottomNav({ aba, setAba }: Props) {
  useEffect(() => {
    console.log('Aba mudou para:', aba);
  }, [aba]);

  return (
    <nav className="bottom-nav">
      {abas.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          id={`nav-${id}`}
          className={`nav-btn ${aba === id ? 'ativa' : ''}`}
          onClick={() => {
            console.log('Clicou na aba:', id);
            console.log('Aba anterior:', aba);

            setAba(id);
          }}
        >
          <span className="icone">
            <Icon size={18} />
          </span>
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}
