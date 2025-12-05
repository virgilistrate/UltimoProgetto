import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import { Container } from "react-bootstrap";

import MobileNavbar from "./components/MobileNavbar";
import DesktopSidebar from "./components/DEsktopSidebar";
import DesktopPlayer from "./components/DesktopPlayer";
import HeroSection from "./components/HeroSection";
import HorizontalList from "./components/HorizontalList";
import GridSection from "./components/GridSection";
import ExplorerList from "./components/ExplorerList";
import Footer from "./components/Footer";
import Player from "./components/Player";

const App = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("queen");

  const fetchData = (query) => {
    setLoading(true);
    fetch(`https://striveschool-api.herokuapp.com/api/deezer/search?q=${query}`)
      .then((response) => response.json())
      .then((result) => {
        setData(result.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchData(query);
  }, [query]);

  const handleSearch = (value) => {
    setQuery(value);
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <DesktopSidebar onSearch={handleSearch} />

      <div className="main-content">
        <MobileNavbar />
        <DesktopPlayer />

        <Container fluid className="py-4 px-3 px-md-4">
          {!loading && data.length > 0 && (
            <>
              <HeroSection data={data} />
              <HorizontalList title="Nuovi episodi radio" data={data} />
              <GridSection title="Nuove uscite" data={data} />
              <ExplorerList />
              <Footer />
            </>
          )}
        </Container>
      </div>

      <div className="d-md-none">
        <Player />
      </div>
    </div>
  );
};

export default App;
