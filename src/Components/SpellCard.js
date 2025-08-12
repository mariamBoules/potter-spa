import React from "react";
import { Card } from "react-bootstrap";

const SpellCard = ({ name, use }) => {
  return (
    <Card
      className="normal-card"
      style={{
        width: "100%",
        background: "linear-gradient(to right, #b33a3a, #f6d364)",
      }}
    >
      <Card.Body>
        <Card.Text className="name-text text-left">{name}</Card.Text>
      </Card.Body>
      <Card.Body>
        <div className="d-flex justify-content-start align-items-left">
          <Card.Text className="founder-text">{use}</Card.Text>
        </div>
      </Card.Body>
    </Card>
  );
};

export default SpellCard;
