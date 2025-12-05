import React from "react";
import { PlayFill, SkipForwardFill } from "react-bootstrap-icons";

const Player = () => {
  return (
    <div className="mobile-player">
      <div className="d-flex align-items-center">
        <div className="bg-secondary rounded p-2 me-2">
          <i className="bi bi-music-note-beamed"></i>
        </div>
        <div className="small text-secondary">In riproduzione</div>
      </div>
      <div className="d-flex align-items-center">
        <PlayFill size={28} className="mx-2" />
        <SkipForwardFill size={24} className="text-secondary" />
      </div>
    </div>
  );
};

export default Player;
