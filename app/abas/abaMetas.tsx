'use client';

import { useEffect, useState } from 'react';
import { Target, Calendar, Trash2 } from 'lucide-react';

export default function AbaMetas() {
  const [metaSemanal, setMetaSemanal] = useState('');
  const [metaMensal, setMetaMensal] = useState('');

  const [inputSemanal, setInputSemanal] = useState('');
  const [inputMensal, setInputMensal] = useState('');

  useEffect(() => {
    const semanal = localStorage.getItem('metaSemanal');
    const mensal = localStorage.getItem('metaMensal');

    if (semanal) setMetaSemanal(semanal);
    if (mensal) setMetaMensal(mensal);
  }, []);

  function salvarMeta(tipo: 'semanal' | 'mensal') {
    if (tipo === 'semanal') {
      setMetaSemanal(inputSemanal);
      localStorage.setItem('metaSemanal', inputSemanal);
      setInputSemanal('');
    }

    if (tipo === 'mensal') {
      setMetaMensal(inputMensal);
      localStorage.setItem('metaMensal', inputMensal);
      setInputMensal('');
    }
  }

  function resetarTudo() {
    setMetaSemanal('');
    setMetaMensal('');
    setInputSemanal('');
    setInputMensal('');

    localStorage.removeItem('metaSemanal');
    localStorage.removeItem('metaMensal');
  }

  const inputStyle = {
    width: '100%',
    padding: '10px 12px',
    borderRadius: '10px',
    border: '1px solid #ddd',
    outline: 'none',
    fontSize: '14px',
    marginTop: '6px',
  };

  const buttonStyle = {
    padding: '10px 14px',
    borderRadius: '10px',
    border: 'none',
    backgroundColor: '#085041',
    color: '#fff',
    fontWeight: 600,
    cursor: 'pointer',
    marginTop: '8px',
  };

  const cardStyle = {
    background: '#f7f7f7',
    borderRadius: '12px',
    padding: '14px',
    marginBottom: '12px',
    border: '1px solid #e5e5e5',
  };

  const labelStyle = {
    fontSize: '13px',
    fontWeight: 600,
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
  };

  const dangerButtonStyle = {
    marginTop: '10px',
    padding: '10px 14px',
    borderRadius: '10px',
    border: '1px solid #ef4444',
    background: 'transparent',
    color: '#ef4444',
    fontWeight: 600,
    cursor: 'pointer',
  };

  return (
    <div style={{ padding: '12px' }}>
      <p style={{ fontSize: '16px', fontWeight: 700, marginBottom: '12px' }}>
        Definir metas
      </p>

      <div style={cardStyle}>
        <div style={labelStyle}>
          <Target size={16} /> Meta Semanal
        </div>

        <input
          style={inputStyle}
          value={inputSemanal}
          onChange={(e) => setInputSemanal(e.target.value)}
          placeholder="Ex: 1200"
        />

        <button style={buttonStyle} onClick={() => salvarMeta('semanal')}>
          Salvar
        </button>

        <div style={{ marginTop: '6px', fontSize: '13px' }}>
          Atual: {metaSemanal || '—'}
        </div>
      </div>

      <div style={cardStyle}>
        <div style={labelStyle}>
          <Calendar size={16} /> Meta Mensal
        </div>

        <input
          style={inputStyle}
          value={inputMensal}
          onChange={(e) => setInputMensal(e.target.value)}
          placeholder="Ex: 5000"
        />

        <button style={buttonStyle} onClick={() => salvarMeta('mensal')}>
          Salvar
        </button>

        <div style={{ marginTop: '6px', fontSize: '13px' }}>
          Atual: {metaMensal || '—'}
        </div>
      </div>

      <button onClick={resetarTudo} style={dangerButtonStyle}>
        <Trash2 size={16} /> Limpar todos os dados
      </button>
    </div>
  );
}
