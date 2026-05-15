export default function Header() {
  const dataHoje = new Intl.DateTimeFormat('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
  }).format(new Date());

  return (
    <header>
      <h1>
        G<span>MD</span>
      </h1>
      <span className="data-hoje">{dataHoje}</span>
    </header>
  );
}
