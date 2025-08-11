import React, { useContext, useEffect, useState } from "react";
import { DataContext } from "../Context/DataContext";
import { Col, Container, Row, Form } from "react-bootstrap";

import BookCard from "../Components/BookCard";

const BooksPage = () => {
  const { books, loading, error } = useContext(DataContext);
  const [word, setWord] = useState("");
  const [filteredBooks, setFilteredBooks] = useState(books);

  const onChangeWord = (e) => {
    setWord(e.target.value);
  };

  useEffect(() => {
    const filtered = books.filter((book) =>
      book?.title.toLowerCase().includes(word.toLowerCase())
    );
    setFilteredBooks(filtered);
  }, [word, books]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <Container style={{ paddingBottom: '60px' }}>
      <Row className="justify-content-center">
        <Form className="d-flex flex-grow-1 me-3 mt-4 justify-content-center">
          <Form.Control
            style={{ width: "600px", height: "45px", textAlign: "center" }}
            onChange={onChangeWord}
            value={word}
            type="search"
            placeholder="Search Books..."
            aria-label="Search"
          />
        </Form>
      </Row>
      <Row>
        {filteredBooks?.length ? (
          filteredBooks.map((book, index) => {
            return (
              <Col md={3} xs={12} sm={6} className="mb-3 ml-3 p-3">
                <BookCard
                  key={index}
                  id={book.index}
                  title={book.title}
                  cover={book.cover}
                  releaseDate={book.releaseDate}
                />
              </Col>
            );
          })
        ) : word?.length > 0 ? (
          <p>No Books found with this Title: {word}</p>
        ) : (
          <p>No Books found </p>
        )}
      </Row>
    </Container>
  );
};

export default BooksPage;
