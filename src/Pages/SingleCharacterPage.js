import React, { useContext, useEffect, useState } from "react";
import { Card } from "react-bootstrap";
import { Link, useNavigate, useParams } from "react-router-dom";
import { DataContext } from "../Context/DataContext";

const SingleCharacterPage = () => {
  const id = useParams();
  const navigate = useNavigate();
  const [currentHouse, setCurrentHouse] = useState(null);
  const { houses, characters, error, loading } = useContext(DataContext);
  useEffect(() => {
    if (houses.length > 0 && characters.length > 0) {
      const houseIndex = houses.find(
        (h) => h.house === characters[id.id].hogwartsHouse
      );

      setCurrentHouse(houseIndex);
    }
  }, [houses, characters, id]);

  const handleHouseClick = () => {
    if (currentHouse !== null) navigate(`/houses/${currentHouse.index}`);
  };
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
            Full Name :{" "}
            <span style={{ color: "#3a6b6b" }}>
              {characters[id.id].fullName}
            </span>
          </Card.Text>
          <Card.Text className="sub-text text-start">
            Nickname :{" "}
            <span style={{ color: "#3a6b6b" }}>
              {characters[id.id].nickname}
            </span>
          </Card.Text>
          <Card.Text className="sub-text text-start">
            Interpreted by :{" "}
            <span style={{ color: "#3a6b6b" }}>
              {characters[id.id].interpretedBy}
            </span>
          </Card.Text>
          <Card.Text className="sub-text text-start">
            Birth Date :{" "}
            <span style={{ color: "#3a6b6b" }}>
              {characters[id.id].birthdate}
            </span>
          </Card.Text>
          <Card.Text className="sub-text text-start">
            Children :{" "}
            {characters[id.id].children.length > 0 ? (
              characters[id.id].children.map((c, index) => {
                return (
                  <li key={index} style={{ color: "#3a6b6b" }}>
                    {c}
                  </li>
                );
              })
            ) : (
              <span style={{ color: "#3a6b6b" }}>
                {characters[id.id].nickname} has no children
              </span>
            )}
          </Card.Text>
          <Card.Text
            className="sub-text text-start"
            onClick={handleHouseClick}
            style={{ cursor: "pointer" }}
          >
            House :{" "}
            <span
              style={{ color: "black", fontWeight: "bolder" }}
              className="house-button"
            >
              {characters[id.id].hogwartsHouse}
            </span>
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
            src={characters[id.id].image}
            style={{ height: "350px", width: "350px" }}
          />
        </Card.Body>
      </Card>
    </div>
  );
};

export default SingleCharacterPage;
