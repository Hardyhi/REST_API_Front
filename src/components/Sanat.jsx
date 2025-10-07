import React, { useState, useEffect } from "react";

function Sanat() {
  const [loading, setLoading] = useState(true);
  const [sanat, setSanat] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch("http://localhost:3000/words");
        const data = await response.json();
        setSanat(data);
        console.log("Haetut sanat:", data);
      } catch (error) {
        console.error("Virhe datan haussa:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []); // Suoritetaan vain kerran sivun latautuessa

  return (
    <div style={{ margin: "20px" }}>
      <h4>Kaikki sanat sanakirjasta</h4>
      {loading ? (
        <p>Ladataan sanoja...</p>
      ) : (
        <ul style={{listStyleType: "none", paddingLeft: 0 }}>
          {sanat.map((sana, index) => (
            <li key={index}>
              <strong>{sana.fin}</strong> — {sana.eng}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Sanat;
