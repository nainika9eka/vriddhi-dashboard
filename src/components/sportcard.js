import React from "react";

function SportCard({ sport, role }) {

  return (
    <div
      style={{
        background: "white",
        margin: "20px",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0px 2px 10px rgba(0,0,0,0.1)"
      }}
    >

      <div
        style={{
          display: "flex",
          justifyContent: "space-between"
        }}
      >
        <h2>{sport.icon} {sport.sport}</h2>

        <span
          style={{
            background: "red",
            color: "white",
            padding: "5px 10px",
            borderRadius: "10px",
            height: "fit-content"
          }}
        >
          LIVE
        </span>
      </div>

      <hr />

      <h3>👧 Girls Match</h3>

      <p>
        <strong>
          {sport.girlsMatch.team1}
        </strong>
        {" vs "}
        <strong>
          {sport.girlsMatch.team2}
        </strong>
      </p>

      <h2>
        {sport.girlsMatch.score1}
        {" - "}
        {sport.girlsMatch.score2}
      </h2>

      <hr />

      <h3>👦 Boys Match</h3>

      <p>
        <strong>
          {sport.boysMatch.team1}
        </strong>
        {" vs "}
        <strong>
          {sport.boysMatch.team2}
        </strong>
      </p>

      <h2>
        {sport.boysMatch.score1}
        {" - "}
        {sport.boysMatch.score2}
      </h2>

      <br />

      <button>
        📅 View Today's Fixtures
      </button>

    </div>
  );
}

export default SportCard;