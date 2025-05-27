import React, { useState, useEffect } from "react";
import "./App.css";


function App() {
  const [currentPage, setCurrentPage] = useState("hem");


  return (
    <div>
      <Header />
      <Navbar setCurrentPage={setCurrentPage} />
      <MainContent currentPage={currentPage} />
      <Footer />
    </div>
  );
}


function Header() {
  const [time, setTime] = useState(new Date());


  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);


  const formattedDate = time.toLocaleDateString("sv-SE");
  const formattedTime = time.toLocaleTimeString("sv-SE", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });


  return (
    <header className="header">
      <img src="/Nyheter.png" alt="Nyheter" className="header-image" />
      <div className="header-dateTime">
        <span>{formattedDate}</span>
        <span>{formattedTime}</span>
      </div>
    </header>
  );
}


function Navbar({ setCurrentPage }) {
  return (
    <nav className="navbar">
      <ul className="nav-list">
        <li><a href="#" onClick={() => setCurrentPage("hem")} className="nav-link">Hem</a></li>
        <li><a href="#" onClick={() => setCurrentPage("ekonomi")} className="nav-link">Ekonomi</a></li>
        <li><a href="#" onClick={() => setCurrentPage("sport")} className="nav-link">Sport</a></li>
        <li><a href="#" onClick={() => setCurrentPage("politik")} className="nav-link">Politik</a></li>
        <li><a href="#" onClick={() => setCurrentPage("noje")} className="nav-link">Nöje</a></li>
      </ul>
    </nav>
  );
}


function MainContent({ currentPage }) {
  const renderPage = () => {
    switch (currentPage) {
      case "hem":
        return (
          <div className="main-content">
            <div className="left-column">
              <Card image="/stare.png" title="Synnedsatta upplever en sämre användarupplevelse" description="En kort beskrivning av nyheten." />
              <Card image="/newyork.png" title="New Yorks biggest economy crisis in ten years" description="En annan kort beskrivning." />
              <Card image="/eu.png" title="EU vägrar ha omröstning" description="Ytterligare en beskrivning." />
              <Card image="/tak.png" title="Elpriser ökar igen" description="Rekordnivåer i hela Europa." />
              <Card image="/tidning.png" title="Barnbidrag förändras" description="Nya regler gäller från maj." />
              <Card image="/glasögon.png" title="Tågstrejk i Tyskland" description="Kan påverka semestertrafiken." />
            </div>
            <div className="middle-column">
              <Card image="/egg.png" title="Nyhet 4" description="En fjärde nyhet." />
              <Card image="/nationellaprovet.png" title="Nationella provet läckt" description="Stora konsekvenser väntas." />
              <Card image="/politik.png" title="Politiker i blåsväder" description="Granskning pågår." />
              <Card image="/baseboll.png" title="Baseboll" description="Baseboll rack" />
              <Card image="/slott.png" title="Kungliga slottet" description="Slott." />
              <Card image="/ingenjör.png" title="Fler startar företag" description="Ny rapport visar ökning." />
            </div>
            <div className="right-column">
              <Card image="/royalty.png" title="Kungligt bröllop" description="Ett storslaget evenemang." />
              <Card image="/slott.png" title="Ny konstutställning" description="Visas i slottets galleri." />
              <Card image="/pengar.png" title="Ekonomiska tips" description="Så sparar du bäst." />
              <Card image="/kungligt.png" title="Modeveckan startar" description="Designers visar framtiden." />
              <Card image="/webb.png" title="Streamingkrig hårdnar" description="Fler tjänster på marknaden." />
              <Card image="/mobil.png" title="Sommarens festivaler" description="Fullspäckat schema i juli." />
            </div>
          </div>
        );
      default:
        return <div>Vald sida: {currentPage}</div>;
    }
  };


  return <div>{renderPage()}</div>;
}


function Footer() {
  return (
    <footer className="footer">
      <p>&copy; Nyheter du kan lita på.</p>
    </footer>
  );
}


function Card({ image, title, description }) {
  return (
    <div className="card">
      <img src={image} alt={title} className="card-image" />
      <h3 className="card-title">{title}</h3>
      <p className="card-description">{description}</p>
    </div>
  );
}


export default App;


