import React, { useState } from "react";

const SanatLomake = () => {
  const [fin, setFin] = useState("");
  const [eng, setEng] = useState("");
  const [viesti, setViesti] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const uusiSana = { fin, eng };

    try {
      const response = await fetch("http://localhost:3000/addword", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(uusiSana),
      });

      if (response.ok) {
        setViesti("Sanan lisäys onnistui!");
        setFin("");
        setEng("");
      } else {
        setViesti("Virhe lisäyksessä. Server vastasi: " + response.status);
      }
    } catch (error) {
      setViesti("Tapahtui virhe: " + error.message);
    }
  };

  return (
    <div style={{ margin: "20px" }}>
      <h4>Lisää uusi sana sanakirjaan</h4>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Suomeksi:</label>
          <input
            type="text"
            value={fin}
            onChange={(e) => setFin(e.target.value)}
            required
            style={{ marginLeft: "10px" }}
          />
        </div>
        <div style={{ marginTop: "10px" }}>
          <label>Englanniksi:</label>
          <input
            type="text"
            value={eng}
            onChange={(e) => setEng(e.target.value)}
            required
            style={{ marginLeft: "10px" }}
          />
        </div>

        <button type="submit" style={{ marginTop: "15px" }}> Lisää sana </button>
      </form>

      {viesti && <p style={{ marginTop: "10px", color: "green" }}>{viesti}</p>}
    </div>
  );
};

export default SanatLomake;
