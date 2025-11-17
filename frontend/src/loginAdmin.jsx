import React, { useState } from 'react';
import './loginAdmin.scss'; 

const LoginAdmin = ({ onLogin, onVoltar }) => {

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

    
    const emailad = 'admin@gmail.com';
    const senhaad = 'flordelotus';

  const handleLoginSubmit = (e) => {
    e.preventDefault();
   
   
    if (!email || !senha) {
        alert("Por favor, preencha o E-mail e a Senha.");
        return;
    }

    
    if (email === emailad && senha === senhaad) {
        alert("Login de administrador feito");
        
     
        onLogin();
    } else {
        alert("E-mail ou Senha incorretos.");
    }
  };

  return (
    <main className="login-admin-container">
      <form className="login-admin-form" onSubmit={handleLoginSubmit}>
        <h2>Login de Administrador</h2>
        <div className="form-grupo">
          <label htmlFor="email">E-mail</label>
          <input 
            type="email" 
            id="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Digite seu email"
          />
        </div>
        <div className="form-grupo">
          <label htmlFor="senha">Senha</label>
          <input 
            type="password" 
            id="senha" 
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            placeholder="Digite sua senha"
          />
        </div>
        <button type="submit" className="btn-login">Entrar</button>
        <button type="button" className="btn-voltar" onClick={onVoltar}>
          &larr; Voltar para a loja
        </button>
      </form>
    </main>
  );
};

export default LoginAdmin;