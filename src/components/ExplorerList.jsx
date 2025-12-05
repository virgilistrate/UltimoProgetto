import React from "react";
import { ChevronRight } from "react-bootstrap-icons";

const ExplorerList = () => {
  const categories = [
    "Esplora per genere",
    "Decenni",
    "Attività e stati d'animo",
    "Worldwide",
    "Classifiche",
    "Audio spaziale",
    "Video musicali",
    "Nuovi artisti",
    "Hit del passato",
  ];

  return (
    <div className="mb-5">
      <h4 className="fw-bold mb-3">Altro da esplorare</h4>
      {categories.map((cat, index) => (
        <div key={index} className="explorer-item">
          <span>{cat}</span>
          <ChevronRight size={14} />
        </div>
      ))}
    </div>
  );
};

export default ExplorerList;
