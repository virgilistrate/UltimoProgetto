import React from "react";
import { Row, Col } from "react-bootstrap";
import { ChevronRight } from "react-bootstrap-icons";

const GridSection = ({ title, data }) => {
  const items = data.slice(6, 12);

  return (
    <div className="mb-5">
      <div className="section-title">
        <span>
          {title} <ChevronRight size={12} />
        </span>
      </div>
      <Row>
        {items.map((track) => (
          <Col xs={6} md={4} lg={2} key={track.id}>
            <div className="song-card">
              <img
                src={track.album.cover_medium}
                alt={track.title}
                className="song-img"
              />
              <div className="song-title">{track.title}</div>
              <div className="song-artist">{track.artist.name}</div>
            </div>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default GridSection;
