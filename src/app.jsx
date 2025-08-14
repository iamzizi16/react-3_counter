import { useState } from "react";

function App() {
  // State untuk counter
  const [count, setCount] = useState(0);

  // State untuk input teks
  const [text, setText] = useState("");

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Latihan React Hooks</h1>

      {/* Counter */}
      <h2>Counter: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Tambah</button>
      <button onClick={() => setCount(count - 1)}>Kurang</button>

      <hr />

      {/* Input teks */}
      <input
        type="text"
        placeholder="Ketik sesuatu..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <p>Isi teks: {text}</p>
    </div>
  );
}

export default App;
