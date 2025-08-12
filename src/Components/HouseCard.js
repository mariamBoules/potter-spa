import React, { useState } from "react";
import { Card } from "react-bootstrap";
import { Link } from "react-router-dom";
import wand from "../images/wand.png";

const HouseCard = ({ id, name, founder, animal, colors }) => {
  const [currentColor, setCurrentColor] = useState(colors[0]);

  const onChangeColor = () => {
    if (currentColor === colors[0]) {
      setCurrentColor(colors[1]);
    } else {
      setCurrentColor(colors[0]);
    }
  };

  return (
    <Card className="normal-card" style={{ backgroundColor: currentColor }}>
      <div className="d-flex justify-content-end wand-img">
        <Card.Img
          src={wand}
          style={{ width: "40px", height: "40px" }}
          onClick={onChangeColor}
        />
      </div>
      <Link to={`/houses/${id}`} style={{ textDecoration: "none" }}>
        <Card.Body>
          <Card.Text className="name-text text-center">{name}</Card.Text>
        </Card.Body>

        <Card.Body>
          <div className="d-flex justify-content-center align-items-center">
            <Card.Text className="founder-text mb-3">{founder}</Card.Text>
          </div>
          <div className="d-flex justify-content-center align-items-center">
            <Card.Text className="animal-text">{animal}</Card.Text>
          </div>
        </Card.Body>
      </Link>
    </Card>
  );
};

export default HouseCard;
