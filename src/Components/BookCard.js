import React from "react";
import { Card } from "react-bootstrap";
import { Link } from "react-router-dom";

const BookCard = ({ id, title, cover, releaseDate }) => {
  return (
    <Card className="normal-card" style={{ width: "100%", height: "100%" }}>
      <Link to={`/books/${id}`} style={{ textDecoration: "none" }}>
        <div style={{ position: "relative" }}>
          <Card.Img
            variant="top"
            src={cover}
            style={{ width: "100%", height: "250px", objectFit: cover }}
          />
        </div>
        <Card.Body>
          <Card.Text className="name-text text-center">{title}</Card.Text>
          <Card.Text className="date-text text-center">{releaseDate}</Card.Text>
        </Card.Body>
      </Link>
    </Card>
  );
};

export default BookCard;
