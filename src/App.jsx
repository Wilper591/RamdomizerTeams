import { useState } from "react";
import "./index.css";

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function splitIntoTeams(arr) {
  return [arr.slice(0, 5), arr.slice(5, 10)];
}

const POSITIONS = ["TOP", "JUNGLE", "MID", "ADC", "SUPPORT"];

function App() {
  const [players, setPlayers] = useState([]);

  // ahora cada equipo es un array de objetos: { name, position }
  const [teamA, setTeamA] = useState([]);
  const [teamB, setTeamB] = useState([]);
  const [inputPlayer, setInputPlayer] = useState("");

  const addPlayer = () => {
    if (!inputPlayer.trim()) return;
    if (players.length >= 10) {
      alert("Ya hay 10 players. Elimina uno antes de añadir.");
      return;
    }
    setPlayers((prev) => [...prev, inputPlayer.trim()]);
    setInputPlayer("");
  };

  const removePlayer = (index) => {
    setPlayers((prev) => prev.filter((_, i) => i !== index));
  };

  const assignPositions = (teamArr) => {
    return teamArr.map((name, i) => ({
      name,
      position: POSITIONS[i] || "",
    }));
  };

  const randomizeTeams = () => {
    if (players.length !== 10) {
      alert("El array debe contener exactamente 10 players.");
      return;
    }
    const shuffled = shuffle([...players]);
    const [a, b] = splitIntoTeams(shuffled);
    setTeamA(assignPositions(a));
    setTeamB(assignPositions(b));
  };

  return (
    <>
      <div className="app">
        <h1>Bienvenido al Randomizer</h1>
      </div>

      <div className="controls">
        <label htmlFor="inputPlayer">Ingresa un player: </label>
        <input
          type="text"
          id="inputPlayer"
          value={inputPlayer}
          onChange={(e) => setInputPlayer(e.target.value)}
        />
        <button onClick={addPlayer}>Añadir</button>
      </div>
      <br />
      <div className="resultados">
        <div className="containterPlayers">
          <div className="players">
            <h2>Players ({players.length}/10):</h2>
            <ul>
              {players.map((p, i) => (
                <li key={i}>
                  {p} <button onClick={() => removePlayer(i)}>Eliminar</button>
                </li>
              ))}
            </ul>
          </div>
          <button onClick={randomizeTeams}>Randomizar Teams</button>
        </div>

        <div className="teams team">
          <div>
            <h2 className="teamA">Equipo A:</h2>
            <ul>
              {teamA.map((p, i) => (
                <li className={`pos ${p.position}`} key={`${p.name}-${i}`}>
                  {p.position} - {p.name}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="teamB">Equipo B:</h2>
            <ul>
              {teamB.map((p, i) => (
                <li className={`pos ${p.position}`} key={`${p.name}-${i}`}>
                  {p.position} - {p.name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
