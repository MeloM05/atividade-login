import React, { useState } from 'react';

function App() {
  // 1. Criar os estados para armazenar os dados
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mensagem, setMensagem] = useState('');

  // 2. Criar a função que valida o clique do botão
  const validarAcesso = () => {
    const emailEsperado = "eduardo.lino@pucpr.br";
    const senhaEsperada = "123456";

    if (email === emailEsperado && senha === senhaEsperada) {
      setMensagem("Acessado com sucesso!");
    } else {
      setMensagem("Usuário ou senha incorretos!");
    }
  };

  return (
    <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px', width: '300px' }}>
      <h1 style={{ margin: '0 0 10px 0' }}>Login</h1>
      
      {/* Input de E-mail */}
      <input 
        type="email" 
        placeholder="E-mail"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      {/* Input de Senha */}
      <input 
        type="password" 
        placeholder="Senha"
        value={senha}
        onChange={(e) => setSenha(e.target.value)}
      />

      {/* Botão de Ação */}
      <button onClick={validarAcesso} style={{ width: 'fit-content' }}>
        Acessar
      </button>

      {/* Label de Resultado */}
      <label style={{ marginTop: '20px', fontWeight: 'bold', fontSize: '1.2rem' }}>
        {mensagem}
      </label>
    </div>
  );
}

export default App;