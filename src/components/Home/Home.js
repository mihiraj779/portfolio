import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import homeLogo from "../../Assets/home-main.svg";
import Particle from "../Particle";
import Home2 from "./Home2";
import Type from "./Type";

function Home() {
  return (
    <section>
      <Container fluid className="home-section" id="home">
        <Particle />
        <Container className="home-content">
          <Row>
            <Col md={7} className="home-header">
              <h1 style={{ paddingBottom: 15 }} className="heading fade-in">
                Hi There!{" "}
                <span className="wave" role="img" aria-labelledby="wave">
                  👋🏻
                </span>
              </h1>

              <h1 className="heading-name fade-in">
                I'M
                <strong className="main-name"> MIHIR RAJ</strong>
              </h1>

              <div style={{ padding: 50, textAlign: "left" }} className="fade-in">
                <Type />
              </div>
            </Col>

            <Col md={5} style={{ paddingBottom: 20 }} className="fade-in">
              <img
                src={homeLogo}
                alt="home pic"
                className="img-fluid"
                style={{ maxHeight: "450px" }}
              />
            </Col>
          </Row>
        </Container>
      </Container>
      <div id="about-section">
        <Home2 />
      </div>
    </section>
  );
}

export default Home;
