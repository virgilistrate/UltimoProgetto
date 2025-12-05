import React, { useState } from "react";
import { Form, InputGroup } from "react-bootstrap";
import {
  HouseDoor,
  Broadcast,
  Grid,
  Search,
  Apple,
} from "react-bootstrap-icons";

const DesktopSidebar = ({ onSearch }) => {
  const [searchText, setSearchText] = useState("");

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      onSearch(searchText);
    }
  };

  return (
    <div className="sidebar d-none d-md-block">
      <div className="px-4 mb-4">
        <div className="d-flex align-items-center mb-4">
          <Apple size={24} className="me-1" />
          <span className="fw-bold fs-4">Music</span>
        </div>
        <InputGroup className="mb-3">
          <InputGroup.Text className="bg-dark border-0 text-secondary">
            <Search />
          </InputGroup.Text>
          <Form.Control
            placeholder="Cerca"
            className="search-input shadow-none"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            onKeyDown={handleKeyPress}
          />
        </InputGroup>
      </div>

      <div className="px-3">
        <a href="#" className="sidebar-link">
          <HouseDoor className="sidebar-icon" /> Home
        </a>
        <a href="#" className="sidebar-link active">
          <Grid className="sidebar-icon" /> Novità
        </a>
        <a href="#" className="sidebar-link">
          <Broadcast className="sidebar-icon" /> Radio
        </a>
      </div>
    </div>
  );
};

export default DesktopSidebar;
