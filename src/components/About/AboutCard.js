import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hello, I'm <span className="purple">Mihir Raj</span>, an
            Associate Software Engineer at <span className="purple"> Mareana Inc.</span> with a
            Bachelor's degree from <span className="purple"> IIT Kharagpur (2024)</span>.
            Originating from the city of waterfalls, Ranchi,
            Jharkhand, my journey includes hands-on experience building robust
            microservices and web applications across diverse domains including
            pharmaceutical manufacturing, credit analysis, and industrial automation.{" "}
            <br />
            <br />
            Outside the tech realm, catch me :
          </p>
          <ul>
            <li className="about-activity">
              <ImPointRight /> On the cricket field
            </li>
            <li className="about-activity">
              <ImPointRight /> Enjoying cartoon movies
            </li>
            <li className="about-activity">
              <ImPointRight /> Flipping through social media
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Driven by creativity, fueled by coffee."{" "}
          </p>
          <footer className="blockquote-footer">Mihir</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
