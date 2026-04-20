import React, { useState } from 'react';

function App() {
  // Estados para armazenar os valores dos inputs
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  // Estado para a mensagem da label
  const [mensagem, setMensagem] = useState('');

  // Função para validar o login
  const handleLogin = () => {
    const emailCorreto = "eduardo.lino@pucpr.br";
    const senhaCorreta = "123456";

    if (email === emailCorreto && password === senhaCorreta) {
      setMensagem("Acessado com sucesso!");
    } else {
      setMensagem("Usuário ou senha incorretos!");
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Login</h1>
      
      <div style={{ marginBottom: '10px' }}>
        <input 
          type="email" 
          placeholder="E-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div style={{ marginBottom: '10px' }}>
        <input 
          type="password" 
          placeholder="Senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <button onClick={handleLogin}>
        Acessar
      </button>

      <div style={{ marginTop: '20px' }}>
        <label><strong>{mensagem}</strong></label>
      </div>
    </div>
  );
}

export default App;