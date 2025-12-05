import React from "react";
import {
  Apple,
  PlayFill,
  SkipBackwardFill,
  SkipForwardFill,
  Shuffle,
  Repeat,
  VolumeUp,
} from "react-bootstrap-icons";

const DesktopPlayer = () => {
  return (
    <div className="d-none d-md-flex align-items-center justify-content-between bg-dark border-bottom border-secondary px-4 py-2 text-white">
      <div className="d-flex align-items-center text-secondary">
        <Shuffle className="me-3" />
        <SkipBackwardFill className="me-3" />
        <PlayFill className="me-3 text-white" size={24} />
        <SkipForwardFill className="me-3" />
        <Repeat />
      </div>

      <div className="d-flex align-items-center border border-secondary rounded px-5 py-1 bg-secondary bg-opacity-25">
        <Apple className="me-2" />
        <small>Apple Music</small>
      </div>

      <div className="d-flex align-items-center w-25">
        <VolumeUp className="me-2" />
        <input type="range" className="form-range" />
        <button className="btn btn-danger btn-sm ms-3 fw-bold">Accedi</button>
      </div>
    </div>
  );
};

export default DesktopPlayer;
