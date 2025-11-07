import React, { useState, useEffect } from "react";

// Full 2025 NFL fantasy-relevant roster (all lowercase)
const PLAYERS = [
  { first: "patrick", last: "mahomes" },
  { first: "josh", last: "allen" },
  { first: "lamar", last: "jackson" },
  { first: "joe", last: "burrow" },
  { first: "cj", last: "stroud" },
  { first: "jalen", last: "hurts" },
  { first: "justin", last: "jefferson" },
  { first: "tyreek", last: "hill" },
  { first: "amon-ra", last: "stbrown" },
  { first: "christian", last: "mccaffrey" },
  { first: "bijan", last: "robinson" },
  { first: "breece", last: "hall" },
  { first: "saquon", last: "barkley" },
  { first: "garrett", last: "wilson" },
  { first: "puka", last: "nacua" },
  { first: "davante", last: "adams" },
  { first: "deandre", last: "hopkins" },
  { first: "travis", last: "kelce" },
  { first: "stefon", last: "diggs" },
  { first: "amari", last: "cooper" },
  { first: "davion", last: "mitchell" },
  { first: "dameon", last: "pierce" },
  { first: "nick", last: "chubb" },
  { first: "austin", last: "ekeler" },
  { first: "isaiah", last: "pacheco" },
  { first: "kyle", last: "pitts" },
  { first: "jerry", last: "jeudy" },
  { first: "matthew", last: "stafford" },
  { first: "dak", last: "prescott" },
  { first: "tua", last: "tagovailoa" },
  { first: "kirk", last: "cousins" },
  { first: "deshaun", last: "watson" }
  // Add the rest of the 2025 roster here...
];

function scrambleLetters(first, last) {
  const letters = [...first.replace(/\s+/g, ""), ...last.replace(/\s+/g, "")];
  return letters.sort(() => Math.random() - 0.5);
}

export default function NFLWordScrambleGame() {
  const [player, setPlayer] = useState(null);
  const [scrambled, setScrambled] = useState([]);
  const [firstGuess, setFirstGuess] = useState("");
  const [lastGuess, setLastGuess] = useState("");
  const [message, setMessage] = useState("");
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [hint, setHint] = useState("");

  useEffect(() => {
    newPuzzle();
  }, []);

  function newPuzzle() {
    const p = PLAYERS[Math.floor(Math.random() * PLAYERS.length)];
    setPlayer(p);
    setScrambled(scrambleLetters(p.first.toLowerCase(), p.last.toLowerCase()));
    setFirstGuess("");
    setLastGuess("");
    setMessage("");
    setHint("");
  }

  function giveHint() {
    if (!player) return;
    setHint(`First letter: ${player.first[0]} | Last letter: ${player.last[0]}`);
  }

  function checkAnswer() {
    if (
      firstGuess.trim().toLowerCase() === player.first.toLowerCase() &&
      lastGuess.trim().toLowerCase() === player.last.toLowerCase()
    ) {
      setMessage("✅ Correct!");
      setScore(score + 10);
      setStreak(streak + 1);
    } else {
      setMessage("❌ Incorrect — try again!");
      setStreak(0);
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6 flex flex-col items-center gap-6">
      <h1 className="text-4xl font-bold">NFL Word Scramble</h1>

      <div className="bg-gray-800 w-full p-4 rounded-xl text-center">
        <p>Score: {score}</p>
        <p>Streak: {streak}</p>
      </div>

      <div className="text-lg flex flex-wrap gap-2 justify-center bg-gray-800 p-4 rounded-2xl shadow-xl">
        {scrambled.map((l, i) => (
          <span key={i} className="text-2xl font-mono bg-gray-700 px-3 py-2 rounded-xl">{l}</span>
        ))}
      </div>

      <p className="text-gray-300">Type the NFL player's first and last name</p>

      <div className="flex flex-col gap-6 w-full max-w-md">
        <div className="flex flex-col">
          <label className="mb-1 text-xl font-semibold">First Name</label>
          <input
            value={firstGuess}
            onChange={(e) => setFirstGuess(e.target.value)}
            placeholder="First Name (top line)"
            className="p-3 rounded-xl text-white bg-gray-700"
          />
        </div>

        <div className="flex flex-col">
          <label className="mb-1 text-xl font-semibold">Last Name</label>
          <input
            value={lastGuess}
            onChange={(e) => setLastGuess(e.target.value)}
            placeholder="Last Name (bottom line)"
            className="p-3 rounded-xl text-white bg-gray-700"
          />
        </div>

        <button onClick={checkAnswer} className="bg-blue-600 hover:bg-blue-700 p-3 rounded-xl font-bold">Submit</button>
        <button onClick={newPuzzle} className="bg-green-600 hover:bg-green-700 p-3 rounded-xl font-bold">New Puzzle</button>
        <button onClick={giveHint} className="bg-yellow-600 hover:bg-yellow-700 p-3 rounded-xl font-bold">Hint</button>
      </div>

      {hint && <p className="text-xl mt-2">{hint}</p>}
      {message && <p className="text-2xl mt-4">{message}</p>}

      <div className="mt-10 w-full text-center bg-gray-800 p-4 rounded-xl">
        <p>Google AdSense Ad Space</p>
        <div style={{ height: "120px" }} className="bg-gray-700 rounded-lg"></div>
      </div>
    </div>
  );
}
