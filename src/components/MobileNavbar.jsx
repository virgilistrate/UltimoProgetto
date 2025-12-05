import React from "react";
import { Navbar, Container, Button } from "react-bootstrap";
import { List, Apple } from "react-bootstrap-icons";

const MobileNavbar = () => {
  return (
    <Navbar
      bg="transparent"
      variant="dark"
      className="d-md-none border-bottom border-dark"
    >
      <Container fluid>
        <Button variant="link" className="text-danger p-0">
          <List size={28} />
        </Button>
        <Navbar.Brand href="#" className="mx-auto d-flex align-items-center">
          <Apple size={20} className="mb-1 me-1" />
          <span className="fw-bold">Music</span>
        </Navbar.Brand>
        <Button
          variant="link"
          className="text-danger text-decoration-none fw-bold p-0"
        >
          Accedi
        </Button>
      </Container>
    </Navbar>
  );
};

export default MobileNavbar;
