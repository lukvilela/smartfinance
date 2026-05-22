import { useState } from "react";

function App() {
  const [descricao, setDescricao] = useState("");
  const [valor, setValor] = useState("");

  const adicionarTransacao = () => {
    console.log("Descrição:", descricao);
    console.log("Valor:", valor);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>SmartFinance</h1>

      <input
        type="text"
        placeholder="Descrição"
        value={descricao}
        onChange={(e) => setDescricao(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Valor"
        value={valor}
        onChange={(e) => setValor(e.target.value)}
      />

      <br /><br />

      <button onClick={adicionarTransacao}>
        Adicionar
      </button>
    </div>
  );
}

export default App;