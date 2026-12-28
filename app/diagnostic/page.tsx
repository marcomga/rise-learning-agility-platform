'use client';

import { useMemo, useState } from 'react';

type Participant = { id: number; name: string; email: string; organization: string; campaign: string; status: 'Convidado' | 'Em andamento' | 'Concluído' };

const initial: Participant[] = [
  { id: 1, name: 'Exemplo de participante', email: 'participante@empresa.com.br', organization: 'Organização demonstrativa', campaign: 'Piloto interno', status: 'Convidado' },
];

export default function DiagnosticCenter() {
  const [items, setItems] = useState(initial);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [campaign, setCampaign] = useState('Piloto interno');
  const [filter, setFilter] = useState('Todos');

  const visible = useMemo(() => filter === 'Todos' ? items : items.filter(p => p.status === filter), [items, filter]);
  function addParticipant(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !organization.trim()) return;
    setItems(prev => [{ id: Date.now(), name: name.trim(), email: email.trim(), organization: organization.trim(), campaign, status: 'Convidado' }, ...prev]);
    setName(''); setEmail(''); setOrganization('');
  }
  const counts = { total: items.length, invited: items.filter(p => p.status === 'Convidado').length, progress: items.filter(p => p.status === 'Em andamento').length, done: items.filter(p => p.status === 'Concluído').length };

  return <main className="shell">
    <header className="topbar"><a className="brand" href="/"><span className="mark">R</span><div><strong>RISE</strong><small>EXECUTIVE</small></div></a><span className="version">DIAGNOSTIC CENTER · MÓDULO 02</span></header>
    <section className="pagehead"><p className="eyebrow">GESTÃO DA APLICAÇÃO</p><h1>Diagnostic <em>Center</em></h1><p className="intro">Gerencie participantes e acompanhe campanhas de diagnóstico em um único ambiente.</p></section>
    <section className="metrics">
      <article><span>BASE</span><strong>{counts.total}</strong><small>Participantes cadastrados</small></article>
      <article><span>CONVITES</span><strong>{counts.invited}</strong><small>Aguardando resposta</small></article>
      <article><span>ANDAMENTO</span><strong>{counts.progress}</strong><small>Diagnósticos iniciados</small></article>
      <article><span>CONCLUSÃO</span><strong>{counts.done}</strong><small>Diagnósticos concluídos</small></article>
    </section>
    <section className="admin-grid">
      <form className="panel" onSubmit={addParticipant}>
        <p className="eyebrow">NOVO REGISTRO</p><h2>Cadastrar participante</h2>
        <label>Nome completo<input value={name} onChange={e=>setName(e.target.value)} placeholder="Nome do participante" required /></label>
        <label>E-mail<input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="nome@empresa.com.br" required /></label>
        <label>Organização<input value={organization} onChange={e=>setOrganization(e.target.value)} placeholder="Empresa / unidade" required /></label>
        <label>Campanha<select value={campaign} onChange={e=>setCampaign(e.target.value)}><option>Piloto interno</option><option>Diagnóstico organizacional</option><option>Turma executiva</option></select></label>
        <button className="primary" type="submit">Adicionar participante</button>
        <p className="formnote">Protótipo local: os registros permanecem apenas na memória desta sessão. Não envia convites nem grava dados em servidor.</p>
      </form>
      <section className="panel roster">
        <div className="rosterhead"><div><p className="eyebrow">ACOMPANHAMENTO</p><h2>Participantes</h2></div><select aria-label="Filtrar status" value={filter} onChange={e=>setFilter(e.target.value)}><option>Todos</option><option>Convidado</option><option>Em andamento</option><option>Concluído</option></select></div>
        <div className="tablewrap"><table><thead><tr><th>Participante</th><th>Organização / campanha</th><th>Status</th></tr></thead><tbody>{visible.map(p=><tr key={p.id}><td><strong>{p.name}</strong><small>{p.email}</small></td><td>{p.organization}<small>{p.campaign}</small></td><td><span className="pill">{p.status}</span></td></tr>)}</tbody></table>{visible.length===0 && <p className="muted">Nenhum participante neste filtro.</p>}</div>
      </section>
    </section>
    <footer><a href="/">RISE EXECUTIVE</a><span>Diagnostic Center · versão de prototipagem</span></footer>
  </main>;
}
