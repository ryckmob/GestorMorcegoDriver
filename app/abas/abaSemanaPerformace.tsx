'use client';

import { CalendarDays, TrendingUp, Trophy, Activity } from 'lucide-react';

type SemanaSectionProps = {
  semanaGrid: React.ReactNode;

  semTotalValor: string;
  semTotalCorridas: string;

  semMelhorDia: string;
  semMelhorDiaLabel: string;

  semMedia: string;

  metaSemanaCard: React.ReactNode;
};

export default function AbaSemanaPerformace({
  semanaGrid,
  semTotalValor,
  semTotalCorridas,
  semMelhorDia,
  semMelhorDiaLabel,
  semMedia,
  metaSemanaCard,
}: SemanaSectionProps) {
  return (
    <div className="secao ativa">
      <p className="secao-titulo">
        <CalendarDays size={18} /> Esta semana
      </p>

      <div className="semana-dias">{semanaGrid}</div>

      <div className="grid-resumo" style={{ marginBottom: '1.25rem' }}>
        <div className="card-resumo destaque">
          <div className="label">Total da semana</div>
          <div className="valor">{semTotalValor}</div>
          <div className="sub">{semTotalCorridas}</div>
        </div>

        <div className="card-resumo">
          <div className="label">Melhor dia</div>
          <div className="valor">{semMelhorDia}</div>
          <div className="sub">{semMelhorDiaLabel}</div>
        </div>

        <div className="card-resumo">
          <div className="label">Média/dia</div>
          <div className="valor">{semMedia}</div>
          <div className="sub">dias trabalhados</div>
        </div>
      </div>

      {metaSemanaCard}
    </div>
  );
}
