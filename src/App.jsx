import { useEffect, useState } from "react";

function SignalBox({ name, signal }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{signal}</p>
    </div>
  );
}

function App() {
  const [markets, setMarkets] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadMarkets() {
      try {
        const response = await fetch("http://127.0.0.1:8000/markets");
        if (!response.ok) throw new Error(`HTTP ${response.status}`);

        const data = await response.json();
        if (active) {
          setMarkets(data);
          setError("");
        }
      } catch (err) {
        if (active) setError(`Python server unavailable: ${err.message}`);
      }
    }

    loadMarkets();
    const timer = setInterval(loadMarkets, 3000);

    return () => {
      active = false;
      clearInterval(timer);
    };
  }, []);

  return (
    <main>
      <h1>Project Rise Brain Box</h1>
      {error && <p>{error}</p>}

      {markets.map((market) => (
        <SignalBox
          key={market.name}
          name={market.name}
          signal={market.signal}
        />
      ))}
    </main>
  );
}

export default App;