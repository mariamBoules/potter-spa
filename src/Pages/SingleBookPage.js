import React, { useContext } from "react";
import { Card } from "react-bootstrap";
import { DataContext } from "../Context/DataContext";
import { useParams } from "react-router-dom";

const SingleBookPage = () => {
  const id = useParams();
  const { books, loading, error } = useContext(DataContext);

  if (loading) {
    return <p>Loading...</p>;
  }
  if (error) {
    return <p>{error}</p>;
  }
  return (
    <div>
      <Card
        className="single-card"
        md="6"
        sm="12"
        style={{ display: "flex", flexDirection: "row" }}
      >
        <Card.Body>
          <Card.Text className="sub-text text-start">
            Book Name :{" "}
            <span style={{ color: "#3a6b6b" }}>{books[id.id].title}</span>
          </Card.Text>
          <Card.Text className="sub-text text-start">
            Original Book Title :{" "}
            <span style={{ color: "#3a6b6b" }}>
              {books[id.id].originalTitle}
            </span>
          </Card.Text>
          <Card.Text className="sub-text text-start">
            Release Date :{" "}
            <span style={{ color: "#3a6b6b" }}>{books[id.id].releaseDate}</span>
          </Card.Text>
          <Card.Text className="sub-text text-start">
            Description :{" "}
            <span style={{ color: "#3a6b6b" }}>{books[id.id].description}</span>
          </Card.Text>
          <Card.Text className="sub-text text-start">
            Number of Pages :{" "}
            <span style={{ color: "#3a6b6b" }}>{books[id.id].pages}</span>
          </Card.Text>
          <Card.Text className="sub-text text-start">
            Book Number :{" "}
            <span style={{ color: "#3a6b6b" }}>{books[id.id].number}</span>
          </Card.Text>
        </Card.Body>
        <Card.Body
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Card.Img
            src={books[id.id].cover}
            style={{ height: "300px", width: "300px" }}
          />
        </Card.Body>
      </Card>
    </div>
  );
};

export default SingleBookPage;
