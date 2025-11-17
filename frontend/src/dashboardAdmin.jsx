import React, { useEffect, useState } from 'react';
import './dashboardAdmin.scss';

const DashboardAdmin = ({ onLogout }) => {

  const API = "http://localhost:5010";

  const [stats, setStats] = useState({
    totalVendas: 0,
    novosCadastros: 0,
    pedidosHoje: 0,
  });
  const [vendas, setVendas] = useState([]);
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    fetch(`${API}/admin/stats`)
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(err => console.error("Erro ao carregar estatísticas:", err));

    fetch(`${API}/admin/vendas`)
      .then(res => res.json())
      .then(data => {
        console.log("RETORNO /vendas:", data);
        setVendas(Array.isArray(data) ? data : []);
      })
      .catch(err => console.error("Erro ao carregar vendas:", err));

    fetch(`${API}/admin/pessoas`)
      .then(res => res.json())
      .then(data => setUsuarios(Array.isArray(data) ? data : []))
      .catch(err => console.error("Erro ao carregar cadastros:", err));

  }, []);

  return (
    <main className="dashboard-container">
      <header className="dashboard-header">
        <h2>Painel de Administrador</h2>
        <button className="btn-logout" onClick={onLogout}>Sair</button>
      </header>

      <section className="stats-rapidas">
        <div className="stat-card">
          <h4>Total de Vendas</h4>
          <p>R$ {Number(stats.totalVendas).toFixed(2).replace('.', ',')}</p>
        </div>
        <div className="stat-card">
          <h4>Novos Cadastros</h4>
          <p>{stats.novosCadastros}</p>
        </div>
        <div className="stat-card">
          <h4>Pedidos Hoje</h4>
          <p>{stats.pedidosHoje}</p>
        </div>
      </section>

      <section className="dashboard-tabela">
        <h3>Últimos Cadastros</h3>
        <table>
          <thead>
            <tr>
              <th>Nome</th>
              <th>E-mail</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map(user => (
              <tr key={user.id}>
                <td>{user.nome}</td>
                <td>{user.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

    </main>
  );
};

export default DashboardAdmin;
