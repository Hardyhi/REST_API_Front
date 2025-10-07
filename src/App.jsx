import { useState } from "react";
import Hakulomake from "./components/Hakulomake";
import Lisayslomake from "./components/Lisayslomake";
import Sanat from "./components/Sanat";
import "./App.css";

function App() {
  const [sivu, setSivu] = useState("Aloitussivu ");

  const meneSivulle = (sivu) => (event) => {
    event.preventDefault();
    setSivu(sivu);
  };

  const sisalto = () => {
    switch (sivu) {
      case "Hakulomake":
        return <Hakulomake />;
      case "Lisayslomake":
        return <Lisayslomake />;
      case "Sanat":
        return <Sanat />;
    }
  }

  const padding = {
    padding: 5,
  };

  return (
    <>
    <div>
       <h1>Sanakirja -sovellus</h1>     

      <a href="" onClick={meneSivulle("Hakulomake")} style={padding}>
        Hakulomake
            &nbsp;|&nbsp;
      </a>
      <a href="" onClick={meneSivulle("Lisayslomake")} style={padding}>
        Lisayslomake
            &nbsp;|&nbsp;
      </a>
      <a href="" onClick={meneSivulle("Sanat")} style={padding}>
        Kaikki sanat
      </a>
      {sisalto()}
      </div>
    </>
  );
}

export default App;
