import React, { useContext } from "react";
import { DataContext } from "../Context/DataContext";
import HouseCard from "../Components/HouseCard";
import { Col, Container, Row } from "react-bootstrap";

const HousesPage = () => {
  const { houses, loading, error } = useContext(DataContext);
  if (loading) {
    return <p>Loading...</p>;
  }
  if (error) {
    return <p>{error}</p>;
  }

  return (
    <Container>
      <Row className="p-5 justify-content-center">
        {houses?.length > 0 ? (
          houses.map((h, index) => {
            return (
              <Col md={6} className="d-flex justify-content-center">
                <HouseCard
                  key={index}
                  id={h.index}
                  name={h.house}
                  founder={h.founder}
                  animal={h.animal}
                  colors={h.colors}
                />
              </Col>
            );
          })
        ) : (
          <p>No Houses Available</p>
        )}
      </Row>
    </Container>
  );
};

export default HousesPage;
