import React, {useState} from "react";

function AdminPanel({ sport }) {

  const [scoreA,setScoreA] = useState(sport.scoreA);
  const [scoreB,setScoreB] = useState(sport.scoreB);

  return (

    <div style={{border:"1px solid blue", padding:"20px"}}>

      <h2>Update Score – {sport.sport}</h2>

      <p>{sport.teamA}</p>
      <input
        value={scoreA}
        onChange={(e)=>setScoreA(e.target.value)}
      />

      <p>{sport.teamB}</p>
      <input
        value={scoreB}
        onChange={(e)=>setScoreB(e.target.value)}
      />

      <button>
        Update Score
      </button>

    </div>

  );
}

export default AdminPanel;