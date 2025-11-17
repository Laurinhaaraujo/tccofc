import React, { useState } from 'react';
import './cadastro.scss';

const Cadastro = ({ onVoltar }) => {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    senha: '',
    telefone: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const dadosParaAPI = {
      nome: formData.nome,
      email: formData.email,
      senha: formData.senha,
      telefone: formData.telefone,
    };

    try {
      const response = await fetch("http://localhost:5010/pessoas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dadosParaAPI), 
      });

      if (response.ok) {
        const data = await response.json();
        alert(`Bem-vinda, ${formData.nome}! Seu cadastro foi realizado com sucesso.`);
        console.log("Cadastro realizado:", data);
      } else {
        const errorData = await response.json();
        
        alert(`Erro ao cadastrar: ${errorData.error || response.statusText}`); 
        console.error("Erro ao cadastrar:", response.status, errorData);
      }
    } catch (error) {
      console.error("Erro de rede:", error);
      alert("Erro de conexão com o servidor. Verifique se o backend está rodando.");
    }
  };

  return (
    <main className="cadastro-container">
      <h2>Crie sua Conta</h2>
      <p>Faça parte da nossa comunidade e apoie nossas artesãs.</p>

      <form className="form-cadastro" onSubmit={handleSubmit}>
        <fieldset>
          <legend>Dados Pessoais</legend>
          <div className="form-grupo">
            <label htmlFor="nome">Nome Completo</label>
            <input 
              type="text" 
              id="nome" 
              name="nome" 
              value={formData.nome} 
              onChange={handleChange} 
              required 
            />
          </div>
          <div className="form-grupo">
            <label htmlFor="email">E-mail</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              value={formData.email} 
              onChange={handleChange} 
              required 
            />
          </div>
          <div className="form-grupo">
            <label htmlFor="telefone">Telefone</label>
            <input 
              type="text" 
              id="telefone" 
              name="telefone" 
              value={formData.telefone} 
              onChange={handleChange} 
              required 
            />
          </div>
          <div className="form-grupo">
            <label htmlFor="senha">Senha</label>
            <input 
              type="password" 
              id="senha" 
              name="senha" 
              value={formData.senha} 
              onChange={handleChange} 
              required 
            />
          </div>
        </fieldset>

        <button type="submit" className="btn-cadastrar">Criar Conta</button>
      </form>

      <button className="btn-voltar" onClick={onVoltar}>
        &larr; Voltar para a loja
      </button>
    </main>
  );
};

export default Cadastro;
