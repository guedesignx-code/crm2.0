import React from "https://esm.sh/react@18.2.0";
import { createRoot } from "https://esm.sh/react-dom@18.2.0/client";

const highlights = [
  {
    title: "Total de leads",
    value: "1.460",
    trend: "+18%",
    description: "Últimos 30 dias"
  },
  {
    title: "Novos hoje",
    value: "82",
    trend: "+12%",
    description: "Leads captados"
  },
  {
    title: "Em conversa",
    value: "324",
    trend: "+7%",
    description: "Atendimento ativo"
  },
  {
    title: "Agendados",
    value: "148",
    trend: "+4%",
    description: "Consultas confirmadas"
  }
];

const kanbanStages = [
  { label: "Novos", value: 34, color: "#4F46E5" },
  { label: "Em análise IA", value: 22, color: "#6366F1" },
  { label: "Em conversa", value: 18, color: "#0EA5E9" },
  { label: "Pendentes", value: 14, color: "#F97316" },
  { label: "Agendando", value: 8, color: "#22C55E" },
  { label: "Urgência", value: 6, color: "#EF4444" },
  { label: "Finalizados", value: 4, color: "#64748B" }
];

const activities = [
  {
    title: "Lead Maria Souza",
    detail: "IA sugeriu resposta para agendamento",
    time: "Há 5 min",
    tag: "IA"
  },
  {
    title: "WhatsApp confirmado",
    detail: "Consulta com Dr. Lucas - 14:30",
    time: "Há 28 min",
    tag: "Agenda"
  },
  {
    title: "Lead Ana Paula",
    detail: "Movido para etapa Pendentes",
    time: "Há 1h",
    tag: "Kanban"
  },
  {
    title: "Origem Instagram",
    detail: "Campanha estética facial",
    time: "Há 2h",
    tag: "Marketing"
  }
];

const appointments = [
  {
    lead: "Ricardo Alves",
    doctor: "Dra. Camila Santos",
    date: "12/04 - 09:00",
    status: "Confirmado"
  },
  {
    lead: "Fernanda Lima",
    doctor: "Dr. Paulo Rocha",
    date: "12/04 - 11:30",
    status: "Pendente"
  },
  {
    lead: "Juliana Castro",
    doctor: "Dra. Denise Braga",
    date: "13/04 - 15:00",
    status: "Urgente"
  },
  {
    lead: "Marcelo Freitas",
    doctor: "Dr. Henrique Melo",
    date: "13/04 - 16:20",
    status: "Confirmado"
  }
];

const sources = [
  { label: "WhatsApp", value: 48 },
  { label: "Instagram", value: 24 },
  { label: "Google Ads", value: 18 },
  { label: "Indicação", value: 10 }
];

const Sidebar = () => (
  <aside className="sidebar">
    <div>
      <div className="brand">
        <div className="brand-logo">CF</div>
        <div>
          <p className="brand-title">ClinicFlow</p>
          <p className="brand-subtitle">CRM Médico</p>
        </div>
      </div>
      <nav className="menu">
        <button className="menu-item active">Dashboard</button>
        <button className="menu-item">Leads</button>
        <button className="menu-item">Kanban</button>
        <button className="menu-item">Agenda</button>
        <button className="menu-item">WhatsApp</button>
        <button className="menu-item">IA Clínica</button>
        <button className="menu-item">Configurações</button>
      </nav>
    </div>
    <div className="sidebar-card">
      <h4>Conexão WhatsApp</h4>
      <p>Clínica Aurora · Online</p>
      <button className="primary-button">Ver sessões</button>
    </div>
  </aside>
);

const Header = () => (
  <header className="header">
    <div>
      <p className="eyebrow">Visão geral</p>
      <h1>Dashboard ClinicFlow</h1>
      <p className="subtitle">Panorama completo do funil e atendimentos da clínica.</p>
    </div>
    <div className="header-actions">
      <button className="ghost-button">Hoje</button>
      <button className="primary-button">Criar lead</button>
      <div className="avatar">DR</div>
    </div>
  </header>
);

const Highlights = () => (
  <section className="highlights">
    {highlights.map((item) => (
      <article className="card highlight" key={item.title}>
        <div>
          <p className="card-title">{item.title}</p>
          <h2>{item.value}</h2>
        </div>
        <div className="trend">
          <span>{item.trend}</span>
          <p>{item.description}</p>
        </div>
      </article>
    ))}
  </section>
);

const Charts = () => (
  <section className="charts">
    <article className="card chart-card">
      <div className="card-header">
        <div>
          <p className="card-title">Funil de conversão</p>
          <p className="card-subtitle">Distribuição atual dos leads</p>
        </div>
        <button className="ghost-button">Últimos 7 dias</button>
      </div>
      <div className="funnel">
        {kanbanStages.map((stage) => (
          <div key={stage.label} className="funnel-row">
            <span>{stage.label}</span>
            <div className="funnel-bar">
              <div style={{ width: `${stage.value * 2.2}%`, background: stage.color }} />
            </div>
            <strong>{stage.value}%</strong>
          </div>
        ))}
      </div>
    </article>
    <article className="card chart-card">
      <div className="card-header">
        <div>
          <p className="card-title">Evolução semanal</p>
          <p className="card-subtitle">Leads x Agendamentos</p>
        </div>
        <button className="ghost-button">Semana atual</button>
      </div>
      <div className="line-chart">
        <svg viewBox="0 0 300 120" aria-hidden="true">
          <path
            d="M10 100 L60 80 L110 90 L160 50 L210 60 L260 30 L290 45"
            fill="none"
            stroke="#4F46E5"
            strokeWidth="3"
          />
          <path
            d="M10 105 L60 95 L110 70 L160 65 L210 40 L260 55 L290 25"
            fill="none"
            stroke="#0EA5E9"
            strokeWidth="3"
          />
        </svg>
        <div className="legend">
          <span><i className="dot primary"></i> Leads</span>
          <span><i className="dot info"></i> Agendamentos</span>
        </div>
      </div>
    </article>
  </section>
);

const Appointments = () => (
  <article className="card table-card">
    <div className="card-header">
      <div>
        <p className="card-title">Agenda médica</p>
        <p className="card-subtitle">Próximos atendimentos confirmados</p>
      </div>
      <button className="ghost-button">Ver agenda</button>
    </div>
    <div className="table">
      {appointments.map((item) => (
        <div key={item.lead} className="table-row">
          <span>{item.lead}</span>
          <span>{item.doctor}</span>
          <span>{item.date}</span>
          <span className={`status ${item.status.toLowerCase()}`}>{item.status}</span>
        </div>
      ))}
    </div>
  </article>
);

const Sources = () => (
  <article className="card sources-card">
    <div className="card-header">
      <div>
        <p className="card-title">Origem dos leads</p>
        <p className="card-subtitle">Canais com maior conversão</p>
      </div>
    </div>
    <div className="sources">
      {sources.map((source) => (
        <div key={source.label} className="source">
          <p>{source.label}</p>
          <div className="source-bar">
            <div style={{ width: `${source.value * 2}%` }}></div>
          </div>
          <span>{source.value}%</span>
        </div>
      ))}
    </div>
  </article>
);

const Activity = () => (
  <article className="card activity-card">
    <div className="card-header">
      <div>
        <p className="card-title">Atividades recentes</p>
        <p className="card-subtitle">Ações da equipe e IA</p>
      </div>
      <button className="ghost-button">Ver todas</button>
    </div>
    <div className="activity-list">
      {activities.map((activity) => (
        <div key={activity.title} className="activity-item">
          <div>
            <p className="activity-title">{activity.title}</p>
            <p className="activity-detail">{activity.detail}</p>
          </div>
          <div className="activity-meta">
            <span className="badge">{activity.tag}</span>
            <span>{activity.time}</span>
          </div>
        </div>
      ))}
    </div>
  </article>
);

const App = () => (
  <div className="app">
    <Sidebar />
    <main>
      <Header />
      <Highlights />
      <Charts />
      <section className="grid">
        <Appointments />
        <Sources />
        <Activity />
      </section>
    </main>
  </div>
);

const root = createRoot(document.getElementById("root"));
root.render(<App />);
