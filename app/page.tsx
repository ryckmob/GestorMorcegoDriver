'use client';

import { useState } from 'react';
import Header from './componentes/header';
import BottomNav from './componentes/menuBottom';
import AbaAbastecimento from './abas/abaAbastecimento';
import AbaMetas from './abas/abaMetas';
import AbaRelatorio from './abas/abaRelatorio';
import AbaHoje from './abas/abaHoje';

export default function Home() {
  const [aba, setAba] = useState('hoje');

  return (
    <>
      <Header />
      <div className="container">
        {aba === 'hoje' && <AbaHoje />}
        {aba === 'abastecimento' && <AbaAbastecimento />}
        {aba === 'relatorio' && <AbaRelatorio />}
        {aba === 'metas' && <AbaMetas />}
      </div>

      <BottomNav aba={aba} setAba={setAba} />
    </>
  );
}
