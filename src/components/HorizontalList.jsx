import React from "react";
import { ChevronRight } from "react-bootstrap-icons";

const HorizontalList = ({ title, data }) => {
  const items = data.slice(2, 6);

  return (
    <div className="mb-5">
      <div className="section-title">
        <span>
          {title} <ChevronRight size={12} />
        </span>
      </div>
      <div className="d-flex scroll-container">
        {items.map((track) => (
          <div
            key={track.id}
            className="me-3"
            style={{ minWidth: "160px", width: "160px" }}
          >
            <img
              src={track.album.cover_medium}
              alt={track.title}
              className="song-img"
            />
            <div className="song-title">{track.title}</div>
            <div className="song-artist">{track.artist.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HorizontalList;
