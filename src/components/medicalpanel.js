import React from "react";

function MedicalPanel({ sport, role }) {
  console.log("Current role:",role);
  const canEditEmergency =
    role === "mentor" ||
    role === "coordinator" ||
    role === "core";
console.log("Role =", role);
console.log("Can Edit =", canEditEmergency);
  return (
    <div style={{ border: "1px solid red", padding: "20px", marginTop: "10px" }}>
      <p>Role: {String(role)}</p>
<p>Can Edit: {String(canEditEmergency)}</p>
      <h3>Medical Support – {sport.sport}</h3>
      <button>Edit Test</button>
      <h4>Requested Items</h4>

      <ul>
        {sport.medicalRequests.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <h4>Emergency Contacts</h4>

      <p>Ambulance: {sport.emergencyContacts.ambulance}</p>
      <p>Medical Room: {sport.emergencyContacts.medicalRoom}</p>
      <p>Doctor: {sport.emergencyContacts.doctor}</p>

      {canEditEmergency && (
        <button style={{background: "red",color: "white"}}>
          Edit Emergency Details
        </button>
      )}

    </div>
  );
}

export default MedicalPanel;