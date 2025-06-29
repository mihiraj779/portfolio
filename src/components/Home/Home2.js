import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import myImg from "../../Assets/avatar.jpg";
import Tilt from "react-parallax-tilt";
import { AiFillGithub, AiFillFacebook, AiFillInstagram } from "react-icons/ai";
import { FaLinkedinIn } from "react-icons/fa";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row>
          <Col md={8} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              LET ME <span className="purple"> INTRODUCE </span> MYSELF
            </h1>
            <p className="home-about-body">
              I'm an Associate Software Engineer with expertise in building
              scalable microservices and full-stack applications across diverse
              domains. 🚀
              <br />
              <br />
              Proficient in
              <i>
                <b className="purple"> Data Structures and Algorithms </b>{" "}
              </i>{" "}
              and fluent in languages like
              <i>
                <b className="purple"> Python, C++, and JavaScript</b>
              </i>
              <br />
              <br />
              Experienced in building
              <i>
                <b className="purple"> microservices and web applications </b>{" "}
              </i>{" "}
              with modern tech stacks, including{" "}
              <i>
                {" "}
                <b className="purple">
                  FastAPI, React, Next.js, and GraphQL{" "}
                </b>{" "}
              </i>
              <br />
              <br />
              Full-stack developer with hands-on experience in
              <i>
                <b className="purple"> FastAPI </b>
              </i>
              and
              <i>
                <b className="purple"> React </b>
              </i>
              , specializing in backend development
            </p>
          </Col>
          <Col md={4} className="myAvtar">
            <Tilt>
              <img src={myImg} className="img-fluid" alt="avatar" />
            </Tilt>
          </Col>
        </Row>
        <Row>
          <Col md={12} className="home-about-social">
            <h1>FIND ME ON</h1>
            <p>
              Feel free to <span className="purple">connect </span>with me
            </p>
            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  href="https://github.com/mihiraj779"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <AiFillGithub />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.facebook.com/rajmihir1311"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <AiFillFacebook />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.linkedin.com/in/mihirraj779/"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <FaLinkedinIn />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.instagram.com/_raj_mihir"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour home-social-icons"
                >
                  <AiFillInstagram />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
