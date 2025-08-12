import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { DataContext } from "../Context/DataContext";
import { Card } from "react-bootstrap";
import CharacterList from "../Components/CharacterList";

const SingleHousePage = () => {
  const id = useParams();
  const [currentCharacters, setCurrentCharacters] = useState([]);
  const { houses, characters, error, loading } = useContext(DataContext);
  useEffect(() => {
    setCurrentCharacters(
      characters.filter((c) => c.hogwartsHouse === houses[id.id].house)
    );
    console.log(currentCharacters);
  }, [characters, houses, id]);
  if (loading) {
    return <p>Loading...</p>;
  }
  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      <Card className="single-card" md="6" sm="12">
        <Card.Body>
          <Card.Text className="sub-text text-start">
            House Name :{" "}
            <span style={{ color: "#3a6b6b" }}>{houses[id.id].house}</span>
          </Card.Text>
          <Card.Text className="sub-text text-start mt-5">
            House Founder :{" "}
            <span style={{ color: "#3a6b6b" }}>{houses[id.id].founder}</span>
          </Card.Text>
          <Card.Text className="sub-text text-start mt-5">
            House Animal :{" "}
            <span style={{ color: "#3a6b6b" }}>
              {houses[id.id].animal} {houses[id.id].emoji}
            </span>
          </Card.Text>
          <Card.Text className="sub-text text-start mt-5">
            Colors :{"  "}
            <span style={{ color: houses[id.id].colors[0] }}>
              {houses[id.id].colors[0]}
            </span>{" "}
            and{" "}
            <span style={{ color: houses[id.id].colors[1] }}>
              {houses[id.id].colors[1]}
            </span>
          </Card.Text>
        </Card.Body>
      </Card>
      <Card className="single-card">
        <Card.Body>
          <Card.Text className="sub-text">Characters : </Card.Text>
          <CharacterList characters={currentCharacters} />
        </Card.Body>
      </Card>
    </div>
  );
};

export default SingleHousePage;
