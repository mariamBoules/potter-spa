import { Card } from "react-bootstrap";
import { Link } from "react-router-dom";

const LandingPage = () => {
  return (
    <div>
      <div className="welcome-message">Welcome to Lumos Data</div>
      <Link to="/Characters" style={{ textDecoration: "none" }}>
        <Card
          className="landing-card"
          md="6"
          sm="12"
          style={{ display: "flex", flexDirection: "row" }}
        >
          <Card.Body>
            <Card.Text className="name-text text-center">Characters </Card.Text>
          </Card.Body>
        </Card>
      </Link>
      <Link to="/houses" style={{ textDecoration: "none" }}>
        <Card
          className="landing-card"
          md="6"
          sm="12"
          style={{ display: "flex", flexDirection: "row" }}
        >
          <Card.Body>
            <Card.Text className="name-text text-center">Houses </Card.Text>
          </Card.Body>
        </Card>
      </Link>
      <Link to="/spells" style={{ textDecoration: "none" }}>
        <Card
          className="landing-card"
          md="6"
          sm="12"
          style={{ display: "flex", flexDirection: "row" }}
        >
          <Card.Body>
            <Card.Text className="name-text text-center">Spells </Card.Text>
          </Card.Body>
        </Card>
      </Link>
      <Link to="/books" style={{ textDecoration: "none" }}>
        <Card
          className="landing-card"
          md="6"
          sm="12"
          style={{ display: "flex", flexDirection: "row" }}
        >
          <Card.Body>
            <Card.Text className="name-text text-center">Books</Card.Text>
          </Card.Body>
        </Card>
      </Link>
    </div>
  );
};

export default LandingPage;
