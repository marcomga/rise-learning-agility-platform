const dimensions = [
  'Agilidade Mental', 'Agilidade com Pessoas', 'Agilidade para Mudanças',
  'Agilidade para Resultados', 'Autoconhecimento', 'Aprendizagem Contínua',
  'Experimentação', 'Visão Sistêmica',
];

export default function Home() {
  return (
    <main className="shell">
      <header className="topbar">
        <div className="brand"><span className="mark">R</span><div><strong>RISE</strong><small>EXECUTIVE</small></div></div>
        <span className="version">INTELLIGENCE PLATFORM 2.0</span>
      </header>
      <section className="hero">
        <p className="eyebrow">ORGANIZATIONAL INTELLIGENCE</p>
        <h1>Learning Agility<br/><em>Intelligence Platform</em></h1>
        <p className="intro">Transforme aprendizagem em movimento estratégico. Uma plataforma para diagnosticar, compreender e desenvolver a agilidade de aprendizagem nas organizações.</p>
        <div className="actions"><a className="primary" href="/diagnostic">Acessar Diagnostic Center</a><a className="secondary" href="#dimensions">Conhecer as dimensões</a><span className="status">AMBIENTE INICIAL · NÃO PUBLICADO</span></div>
      </section>
      <section className="metrics">
        <article><span>01</span><strong>Diagnóstico</strong><small>Questionário proprietário</small></article>
        <article><span>02</span><strong>Inteligência</strong><small>Oito dimensões de análise</small></article>
        <article><span>03</span><strong>Desenvolvimento</strong><small>Indicadores para evolução</small></article>
      </section>
      <section id="dimensions" className="dimensions">
        <div><p className="eyebrow">FRAMEWORK RISE</p><h2>Oito dimensões.<br/>Uma visão integrada.</h2><p className="muted">Esta estrutura é uma área inicial de interface. Os nomes e a matriz definitiva deverão ser conferidos com o instrumento proprietário aprovado antes de ativar a pontuação.</p></div>
        <div className="dimension-grid">{dimensions.map((d, i) => <div className="dimension" key={d}><span>{String(i+1).padStart(2,'0')}</span>{d}</div>)}</div>
      </section>
      <footer><span>RISE EXECUTIVE</span><span>Estratégia · Gestão · Performance · IA</span></footer>
    </main>
  );
}
