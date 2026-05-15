'use client';

import {
  DollarSign,
  Smartphone,
  Calendar,
  Car,
  Save,
  ListChecks,
} from 'lucide-react';

import { useState } from 'react';

export default function AbaHoje() {
  const [data] = useState({
    labelSemanaAtual: 'Semana atual (12 a 18)',
    totalHoje: 'R$ 120,00',
    corridasHoje: '8 corridas hoje',
    totalSemana: 'R$ 780,00',
    corridasSemana: '52 corridas',
    totalMes: 'R$ 3.240,00',
    corridasMes: '210 corridas',
    badgeQtd: 5,
  });

  const [apps, setApps] = useState({
    uber: '',
    indrive: '',
    '99': '',
    outro: '',
    data: '',
    corridas: '',
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setApps((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }

  function salvar() {
    console.log('Salvando dados do dia:', apps);
  }

  return (
    <div className="secao ativa">
      <div className="semana-label">{data.labelSemanaAtual}</div>

      <div className="grid-resumo">
        <div className="card-resumo destaque">
          <div className="label">Total de hoje</div>
          <div className="valor">{data.totalHoje}</div>
          <div className="sub">{data.corridasHoje}</div>
        </div>
      </div>

      <div className="grid-resumo-cards-secondary" style={{ width: '100%' }}>
        <div className="card-resumo-secondary">
          <div className="label">Semana anterior</div>
          <div className="valor">{data.totalSemana}</div>
          <div className="sub">{data.corridasSemana}</div>
        </div>

        <div className="card-resumo-secondary">
          <div className="label">Mês atual</div>
          <div className="valor">{data.totalMes}</div>
          <div className="sub">{data.corridasMes}</div>
        </div>
      </div>

      <div className="card-form">
        <h3>
          <Smartphone size={18} /> Ganhos por App
        </h3>

        <p
          className="texto-ajuda"
          style={{ fontSize: '13px', color: '#8f9898' }}
        >
          Informe quanto você ganhou em cada plataforma hoje
        </p>

        <div className="form-grupo">
          <label style={{ marginTop: '10px' }}>
            <Calendar size={14} /> Data
          </label>
          <input
            style={{ marginTop: '10px', marginBottom: '10px' }}
            type="date"
            name="data"
            value={apps.data}
            onChange={handleChange}
          />
        </div>

        <div className="apps-grid">
          <div className="app-input-card">
            <span className="app-label">Uber</span>
            <input
              type="number"
              name="uber"
              value={apps.uber}
              onChange={handleChange}
              placeholder="R$ 0,00"
            />
          </div>

          <div className="app-input-card">
            <span className="app-label">99</span>
            <input
              type="number"
              name="99"
              value={apps['99']}
              onChange={handleChange}
              placeholder="R$ 0,00"
            />
          </div>

          <div className="app-input-card">
            <span className="app-label">inDrive</span>
            <input
              type="number"
              name="indrive"
              value={apps.indrive}
              onChange={handleChange}
              placeholder="R$ 0,00"
            />
          </div>

          <div className="app-input-card">
            <span className="app-label">Outro</span>
            <input
              type="number"
              name="outro"
              value={apps.outro}
              onChange={handleChange}
              placeholder="R$ 0,00"
            />
          </div>
        </div>

        <div className="form-grupo">
          <label>
            <Car size={14} /> Total de corridas no dia
          </label>
          <input
            style={{ marginTop: '10px', marginBottom: '10px' }}
            type="number"
            name="corridas"
            value={apps.corridas}
            onChange={handleChange}
            placeholder="Ex: 8"
          />
        </div>

        <button className="btn-verde" onClick={salvar}>
          <Save size={16} /> Salvar Ganhos do Dia
        </button>
      </div>

      <div className="lista-titulo">
        <ListChecks size={16} /> Registros da semana
        <span className="badge-qtd">{data.badgeQtd}</span>
      </div>
    </div>
  );
}
