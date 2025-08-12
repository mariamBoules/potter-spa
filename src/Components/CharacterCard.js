import React, { useContext } from "react";
import { Card } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { DataContext } from "../Context/DataContext";

const CharacterCard = ({ image, nickname, house, id }) => {
  const { houses } = useContext(DataContext);
  const navigate = useNavigate();
  const currentHouse = houses.find((h) => h.house === house);

  const handleCardClick = () => {
    navigate(`/characters/${id}`);
  };
  return (
    <Card className="normal-card" onClick={handleCardClick}>
      <div style={{ position: "relative" }}>
        <Card.Img
          variant="top"
          src={image}
          style={{ width: "100%", height: "228px" }}
        />
      </div>
      <Card.Body>
        <Card.Text className="name-text text-center">{nickname}</Card.Text>
      </Card.Body>
      <Card.Body>
        <div className="d-flex justify-content-center align-items-center">
          <Link
            to={`/houses/${currentHouse.index}`}
            style={{ textDecoration: "none", color: "grey" }}
            onClick={(e) => e.stopPropagation()}
          >
            <Card.Text className="house-text">{house}</Card.Text>
          </Link>
        </div>
      </Card.Body>
    </Card>
  );
};

export default CharacterCard;
