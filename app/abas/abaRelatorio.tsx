'use client';

import {
  BarChart3,
  DollarSign,
  Fuel,
  Wrench,
  Package,
  Plus,
  Calendar,
  FileText,
} from 'lucide-react';

import { useState } from 'react';

export default function AbaRelatorio() {
  const [data] = useState({
    labelSemanaRelatorio: 'Semana 12 a 18',

    relUber: 'R$ 1.200,00',
    rel99: 'R$ 540,00',
    relIndrive: 'R$ 320,00',
    relOutro: 'R$ 180,00',
    relTotalBruto: 'R$ 2.240,00',

    relCombustivel: 'R$ 680,00',
    relManutencao: 'R$ 220,00',
    relOutrosCustos: 'R$ 90,00',
    relTotalCustos: 'R$ 990,00',
  });

  const [form, setForm] = useState({
    valor: '',
    tipo: 'Manutenção',
    data: '',
    descricao: '',
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }

  function adicionarCusto() {
    console.log('Novo custo:', form);
  }

  return (
    <div className="secao ativa">
      <p className="secao-titulo">
        <BarChart3 size={18} /> Relatório Semanal
      </p>

      <div className="semana-label">{data.labelSemanaRelatorio}</div>

      {/* Lucro card removido (não recebido mais via props) */}
      <div className="card-resumo destaque" style={{ marginBottom: '10px' }}>
        <div className="label">Lucro estimado</div>
        <div className="valor">{data.relTotalBruto}</div>
        <div className="sub">após custos: {data.relTotalCustos}</div>
      </div>

      <div className="relatorio-total">
        <div className="titulo-bloco">
          <DollarSign size={14} /> Receitas
        </div>

        <div className="relatorio-linha">
          <span className="relatorio-nome">Uber</span>
          <span className="relatorio-val positivo">{data.relUber}</span>
        </div>

        <div className="relatorio-linha">
          <span className="relatorio-nome">99</span>
          <span className="relatorio-val positivo">{data.rel99}</span>
        </div>

        <div className="relatorio-linha">
          <span className="relatorio-nome">inDrive</span>
          <span className="relatorio-val positivo">{data.relIndrive}</span>
        </div>

        <div className="relatorio-linha">
          <span className="relatorio-nome">Outro</span>
          <span className="relatorio-val positivo">{data.relOutro}</span>
        </div>

        <div className="relatorio-linha destaque-total">
          <span className="relatorio-nome">Total bruto</span>
          <span className="relatorio-val positivo valor-grande">
            {data.relTotalBruto}
          </span>
        </div>
      </div>

      <div className="relatorio-total">
        <div className="titulo-bloco">
          <Package size={14} /> Custos
        </div>

        <div className="relatorio-linha">
          <span className="relatorio-nome">
            <Fuel size={14} /> Combustível
          </span>
          <span className="relatorio-val negativo">{data.relCombustivel}</span>
        </div>

        <div className="relatorio-linha">
          <span className="relatorio-nome">
            <Wrench size={14} /> Manutenções
          </span>
          <span className="relatorio-val negativo">{data.relManutencao}</span>
        </div>

        <div className="relatorio-linha">
          <span className="relatorio-nome">Outros custos</span>
          <span className="relatorio-val negativo">{data.relOutrosCustos}</span>
        </div>

        <div className="relatorio-linha destaque-total">
          <span className="relatorio-nome">Total de custos</span>
          <span className="relatorio-val negativo valor-grande">
            {data.relTotalCustos}
          </span>
        </div>
      </div>

      <div className="card-form">
        <h3>
          <Plus size={18} /> Adicionar Custo
        </h3>

        <div className="form-row">
          <div className="form-grupo">
            <label>Valor (R$)</label>
            <input
              type="number"
              name="valor"
              value={form.valor}
              onChange={handleChange}
              placeholder="0,00"
            />
          </div>

          <div className="form-grupo">
            <label>Tipo</label>
            <select name="tipo" value={form.tipo} onChange={handleChange}>
              <option value="Manutenção">Manutenção</option>
              <option value="Outros">Outros</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-grupo">
            <label>
              <Calendar size={14} /> Data
            </label>
            <input
              type="date"
              name="data"
              value={form.data}
              onChange={handleChange}
            />
          </div>

          <div className="form-grupo">
            <label>
              <FileText size={14} /> Descrição
            </label>
            <input
              type="text"
              name="descricao"
              value={form.descricao}
              onChange={handleChange}
              placeholder="Ex: troca de óleo..."
            />
          </div>
        </div>

        <button className="btn-vermelho" onClick={adicionarCusto}>
          Registrar Custo
        </button>
      </div>

      <div className="lista-titulo">Custos registrados</div>

      <div className="lista-vazia">Nenhum custo registrado ainda</div>
    </div>
  );
}
