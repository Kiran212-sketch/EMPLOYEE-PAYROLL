

import React from "react";
import "../styles/Building.css"; 

function Building() {
  return (
    <div className="building-container">
      <div className="building-header">
        <h2>Choose Your Builder</h2>
        <p>Select one of the builder options below to continue.</p>
      </div>

      <div className="builder-options">
        <div className="builder-card">
          <img src="https://via.placeholder.com/150" alt="Builder 1" />
          <h3>Builder Option 1</h3>
          <button>Select</button>
        </div>

        <div className="builder-card">
          <img src="https://via.placeholder.com/150" alt="Builder 2" />
          <h3>Builder Option 2</h3>
          <button>Select</button>
        </div>
      </div>
    </div>
  );
}

export default Building;
