import React from "react";
import { Container, Navbar, Nav } from "react-bootstrap";
import logo from "../images/logo.jpeg";
import { NavLink } from "react-router-dom";

const NavigationBar = () => {
  return (
    <Navbar expand="lg" className="px-3" variant="dark" bg="dark">
      <Container fluid>
        <Navbar.Brand href="/">
          <img src={logo} width="100" alt="logo" />
        </Navbar.Brand>
        <Nav className="ml-4 p-2 navbar-links">
          <Nav.Link href="/characters">Characters</Nav.Link>
          <Nav.Link href="/books">Books</Nav.Link>
          <Nav.Link href="/spells">Spells</Nav.Link>
          <Nav.Link href="/houses">Houses</Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;
