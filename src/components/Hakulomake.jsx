import React, { useState, useEffect } from "react";

const Hakulomake = () => {
  const [hakuehto, setHakuehto] = useState("");
  const [data, setData] = useState(null);
  const [viesti, setViesti] = useState("");

  useEffect(() => {
    console.log("hakuehto muuttui:", hakuehto);
  }, [hakuehto]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setViesti(""); // tyhjennetään vanhat viestit
    setData(null); // tyhjennetään vanhat tulokset

    try {
      const response = await fetch(
        `http://localhost:3000/word/${(hakuehto)}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const vastaus = await response.json();

      // Jos backend palauttaa message: "Word not found"
      if (vastaus.message === "Word not found") {
        setViesti("Sanaa ei löytynyt sanakirjasta.");
        setData(null);
      } else {
        setData(vastaus);
        setViesti(""); // ei virhettä
      }
    } catch (error) {
      console.error("Tapahtui virhe:", error);
      setViesti("Virhe haussa, tarkista palvelin.");
    }
  };

  return (
    <div>
      <h4>Hae sanaa Suomeksi</h4>
      <form onSubmit={handleSubmit}>
        <div className="search">
          <label>Hakuehto: </label>
          <input
            type="text"
            id="hakuehto_id"
            value={hakuehto}
            onChange={(e) => setHakuehto(e.target.value)}
            required
            style={{ marginLeft: "10px"}}
          />
        </div>
        <button type="submit" style={{marginTop: "15px"}}>Etsi sanaa</button>
      </form>

      {/* Näytetään tulos tai virhe */}
      {data ? (
        <div>
          <p>
            <strong>Suomi:</strong> {data.fin}
          </p>
          <p>
            <strong>Englanti:</strong> {data.eng}
          </p>
        </div>
      ) : (
        viesti && <p style={{ color: "red" }}>{viesti}</p>
      )}
    </div>
  );
};

export default Hakulomake;
