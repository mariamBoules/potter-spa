import React, { useContext } from "react";
import { Col, Container, Row } from "react-bootstrap";
import { DataContext } from "../Context/DataContext";
import SpellCard from "../Components/SpellCard";

const SpellsPage = () => {
  const { spells, error, loading } = useContext(DataContext);
  if (loading) {
    return <p>Loading...</p>;
  }
  if (error) {
    return <p>{error}</p>;
  }
  return (
    <Container>
      <Row className="p-5 justify-content-start">
        {spells?.length > 0 ? (
          spells.map((s, index) => {
            return (
              <Col md={12} className="d-flex justify-content-start">
                <SpellCard key={index} name={s.spell} use={s.use} />
              </Col>
            );
          })
        ) : (
          <p>No Spells Available</p>
        )}
      </Row>
    </Container>
  );
};

export default SpellsPage;
