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
              I'm a Software Engineer with 2.5+ years of experience building
              scalable backend systems, distributed microservices, and
              AI-powered enterprise automation. 🚀
              <br />
              <br />
              I design
              <i>
                <b className="purple">
                  {" "}
                  event-driven architectures, agentic AI workflows{" "}
                </b>
              </i>
              and
              <i>
                <b className="purple"> production-grade APIs </b>
              </i>
              using
              <i>
                <b className="purple"> Python, FastAPI, AWS, PostgreSQL and Redis</b>
              </i>
              <br />
              <br />
              Strong focus on
              <i>
                <b className="purple">
                  {" "}
                  system reliability, performance optimization{" "}
                </b>
              </i>
              and engineering quality
              <br />
              <br />
              <i>
                <b className="purple">Codeforces Expert (1610) </b>
              </i>
              and
              <i>
                <b className="purple"> Best All-Rounder </b>
              </i>
              from IIT Kharagpur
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
