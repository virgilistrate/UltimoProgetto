import React from "react";

const Footer = () => {
  return (
    <div className="py-4 mt-5 border-top border-secondary">
      <div className="mb-3">
        <span className="me-3 text-light fw-bold">Italia</span>
        <span className="text-secondary">English (UK)</span>
      </div>
      <p className="text-secondary small mb-2">
        Copyright © 2024 Apple Inc. Tutti i diritti riservati.
      </p>
      <div className="d-flex flex-wrap">
        <a href="#" className="footer-link">
          Condizioni dei servizi internet
        </a>
        <a href="#" className="footer-link">
          Apple Music e privacy
        </a>
        <a href="#" className="footer-link">
          Avviso sui cookie
        </a>
        <a href="#" className="footer-link">
          Supporto
        </a>
        <a href="#" className="footer-link">
          Feedback
        </a>
      </div>
    </div>
  );
};

export default Footer;
