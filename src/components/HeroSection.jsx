import React from "react";
import { Row, Col } from "react-bootstrap";

const HeroSection = ({ data }) => {
  const heroItems = data.slice(0, 2);

  return (
    <div className="mb-5">
      <h1 className="fw-bold mb-4">Novità</h1>
      <div className="border-top border-secondary pt-3">
        <Row>
          {heroItems.map((track) => (
            <Col md={6} key={track.id} className="mb-4">
              <div className="sub-header">NUOVA STAZIONE RADIO</div>
              <h4 className="fw-normal mb-1">Ascolta {track.artist.name}</h4>
              <p className="text-secondary mb-3">Solo su Apple Music</p>
              <div className="hero-card">
                <img
                  src={track.album.cover_xl}
                  alt={track.title}
                  className="hero-img"
                />
                <div className="position-absolute bottom-0 start-0 p-3">
                  <h2 className="fw-bold mb-0">{track.title}</h2>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </div>
    </div>
  );
};

export default HeroSection;
