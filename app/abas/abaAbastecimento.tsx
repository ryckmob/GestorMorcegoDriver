'use client';

import { Fuel, Calendar, Gauge, FileText, Plus } from 'lucide-react';
import { useState } from 'react';

export default function AbaAbastecimento() {
  const [data] = useState({
    totalAbastSemana: 'R$ 680,00',
    qtdAbastSemana: '5 abastecimentos',
    totalAbastMes: 'R$ 2.940,00',
    mediaAbast: 'R$ 136,00',
  });

  function adicionarAbastecimento() {
    console.log('Registrar abastecimento');
  }

  return (
    <div className="secao ativa">
      <p className="secao-titulo">
        <Fuel size={18} /> Controle de Abastecimento
      </p>

      <div className="grid-resumo">
        <div
          className="card-resumo destaque-vermelho"
          style={{ gridColumn: '1' }}
        >
          <div className="label">Total abastecido (semana)</div>
          <div className="valor">{data.totalAbastSemana}</div>
          <div className="sub">{data.qtdAbastSemana}</div>
        </div>

        <div className="card-resumo">
          <div className="label">Total do mês</div>
          <div className="valor">{data.totalAbastMes}</div>
          <div className="sub">em combustível</div>
        </div>

        <div className="card-resumo">
          <div className="label">Média por abast.</div>
          <div className="valor">{data.mediaAbast}</div>
          <div className="sub">esta semana</div>
        </div>
      </div>

      <div className="card-form">
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Plus size={18} />
          Novo Abastecimento
        </h3>

        <div className="form-row">
          <div className="form-grupo">
            <label>Valor (R$)</label>
            <input type="number" placeholder="0,00" />
          </div>

          <div className="form-grupo">
            <label>Litros</label>
            <input type="number" placeholder="Ex: 30" />
          </div>
        </div>

        <div className="form-row">
          <div className="form-grupo">
            <label>
              <Calendar size={14} /> Data
            </label>
            <input type="date" />
          </div>

          <div className="form-grupo">
            <label>
              <Gauge size={14} /> KM
            </label>
            <input type="number" placeholder="Ex: 45230" />
          </div>
        </div>

        <div className="form-grupo">
          <label>
            <FileText size={14} /> Observação
          </label>
          <input
            style={{ marginBottom: '10px' }}
            type="text"
            placeholder="Ex: Posto Shell..."
          />
        </div>

        <button className="btn-vermelho" onClick={adicionarAbastecimento}>
          <Fuel size={16} /> Registrar Abastecimento
        </button>
      </div>

      <div className="lista-titulo">Abastecimentos</div>

      <div className="lista-vazia">Nenhum abastecimento registrado ainda</div>
    </div>
  );
}
