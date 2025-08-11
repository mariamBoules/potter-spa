import { useContext, useEffect, useState } from "react";
import { DataContext } from "../Context/DataContext";
import CharacterCard from "../Components/CharacterCard";
import { Col, Container, Form, Row } from "react-bootstrap";

const CharactersPage = () => {
  const { characters, loading, error } = useContext(DataContext);
  const [word, setWord] = useState("");
  const [filteredCharacters, setFilteredCharacters] = useState(characters);

  const onChangeWord = (e) => {
    setWord(e.target.value);
  };

  useEffect(() => {
    const filtered = characters.filter((ch) =>
      ch?.nickname.toLowerCase().includes(word.toLowerCase())
    );
    setFilteredCharacters(filtered);
  }, [word, characters]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <Container>
      <Row>
        <Form className="d-flex flex-grow-1 me-3 mt-4 justify-content-center">
          <Form.Control
            style={{ width: "600px", height: "45px", textAlign: "center" }}
            onChange={onChangeWord}
            value={word}
            type="search"
            placeholder="Search Characters..."
            aria-label="Search"
          />
        </Form>
      </Row>
      <Row>
        {filteredCharacters?.length ? (
          filteredCharacters.map((ch, index) => {
            return (
              <Col>
                <CharacterCard
                  image={ch.image}
                  nickname={ch.nickname}
                  house={ch.hogwartsHouse}
                  id={ch.index}
                  key={index}
                />
              </Col>
            );
          })
        ) : word?.length > 0 ? (
          <p>No Character found with this Nickname: {word}</p>
        ) : (
          <p>No Characters found </p>
        )}
      </Row>
    </Container>
  );
};

export default CharactersPage;
