import { useState } from "react";
import "./App.css";

const themes = {
  Animaux: ["🐶", "🐱", "🐰", "🦊", "🐼", "🐸"],
  Fruits: ["🍓", "🍌", "🍎", "🍇", "🍉", "🍍"],
  Sports: ["⚽", "🏀", "🎾", "🏈", "🏐", "🏓"],
};

const niveaux = {
  Débutant: 3,
  Intermédiaire: 4,
  Avancé: 6,
};

function melangerCartes(cartes) {
  return [...cartes].sort(() => Math.random() - 0.5);
}

function App() {
  const [niveau, setNiveau] = useState("Débutant");
  const [theme, setTheme] = useState("Animaux");
  const [jeuCommence, setJeuCommence] = useState(false);
  const [cartes, setCartes] = useState([]);
  const [cartesRetournees, setCartesRetournees] = useState([]);
  const [pairesTrouvees, setPairesTrouvees] = useState([]);
  const [coups, setCoups] = useState(0);
  const [message, setMessage] = useState("");

  function commencerJeu() {
    const nombrePaires = niveaux[niveau];
    const symboles = themes[theme].slice(0, nombrePaires);

    const nouvellesCartes = melangerCartes(
      [...symboles, ...symboles].map((symbole, index) => ({
        id: index,
        symbole: symbole,
      }))
    );

    setCartes(nouvellesCartes);
    setCartesRetournees([]);
    setPairesTrouvees([]);
    setCoups(0);
    setMessage("Trouvez toutes les paires !");
    setJeuCommence(true);
  }

  function cliquerCarte(carte) {
    if (
      cartesRetournees.length === 2 ||
      cartesRetournees.some((c) => c.id === carte.id) ||
      pairesTrouvees.includes(carte.symbole)
    ) {
      return;
    }

    const nouvellesRetournees = [...cartesRetournees, carte];
    setCartesRetournees(nouvellesRetournees);

    if (nouvellesRetournees.length === 2) {
      setCoups(coups + 1);

      if (nouvellesRetournees[0].symbole === nouvellesRetournees[1].symbole) {
        setPairesTrouvees([...pairesTrouvees, carte.symbole]);
        setMessage("Bonne paire trouvée !");
        setCartesRetournees([]);
      } else {
        setMessage("Les cartes ne correspondent pas. Essayez encore.");
        setTimeout(() => {
          setCartesRetournees([]);
        }, 900);
      }
    }
  }

  const nombrePaires = niveaux[niveau];
  const jeuTermine = jeuCommence && pairesTrouvees.length === nombrePaires;

  return (
    <div className="app">
      {!jeuCommence && (
        <section className="setup">
          <h1>MemoMatch</h1>
          <p className="subtitle">Trouvez toutes les paires !</p>

          <div className="panel">
            <h2>Paramètres du jeu</h2>

            <h3>Choisir un niveau</h3>
            <div className="options">
              {Object.keys(niveaux).map((n) => (
                <button
                  key={n}
                  className={niveau === n ? "active" : ""}
                  onClick={() => setNiveau(n)}
                >
                  {n}
                </button>
              ))}
            </div>

            <h3>Choisir un thème</h3>
            <div className="options">
              {Object.keys(themes).map((t) => (
                <button
                  key={t}
                  className={theme === t ? "active" : ""}
                  onClick={() => setTheme(t)}
                >
                  {t}
                </button>
              ))}
            </div>

            <button className="start" onClick={commencerJeu}>
              Commencer le jeu →
            </button>
          </div>
        </section>
      )}

      {jeuCommence && !jeuTermine && (
        <section className="game">
          <header className="topbar">
            <button className="back" onClick={() => setJeuCommence(false)}>
              ←
            </button>
            <h1>MemoMatch</h1>
            <div className="stats">
              <span>Coups : {coups}</span>
              <span>
                Paires : {pairesTrouvees.length} / {nombrePaires}
              </span>
            </div>
          </header>

          <p className="game-info">
            Niveau : <strong>{niveau}</strong> • Thème : <strong>{theme}</strong>
          </p>

          <div className="grid">
            {cartes.map((carte) => {
              const visible =
                cartesRetournees.some((c) => c.id === carte.id) ||
                pairesTrouvees.includes(carte.symbole);

              return (
                <button
                  key={carte.id}
                  className={visible ? "card visible" : "card"}
                  onClick={() => cliquerCarte(carte)}
                >
                  {visible ? carte.symbole : "?"}
                </button>
              );
            })}
          </div>

          <p className={message.includes("Bonne") ? "feedback good" : "feedback bad"}>
            {message}
          </p>
        </section>
      )}

      {jeuTermine && (
        <section className="result">
          <div className="trophy">🏆</div>
          <h1>Partie terminée !</h1>

          <div className="result-card">
            <p>
              <strong>Niveau :</strong> {niveau}
            </p>
            <p>
              <strong>Thème :</strong> {theme}
            </p>
            <p>
              <strong>Résultat :</strong> {nombrePaires} paires trouvées
            </p>
            <p>
              <strong>Coups utilisés :</strong> {coups}
            </p>
          </div>

          <p className="success">Excellent travail ! Essayez de battre votre score.</p>

          <button className="start" onClick={commencerJeu}>
            Nouvelle partie
          </button>

          <button className="secondary" onClick={() => setJeuCommence(false)}>
            Retour aux paramètres
          </button>
        </section>
      )}

      <footer>Conçu par Luca Ferriss</footer>
    </div>
  );
}

export default App;