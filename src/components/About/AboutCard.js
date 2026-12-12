import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p style={{ textAlign: "justify" }}>
            Hello, I'm <span className="purple">Mihir Raj</span>, a Software
            Engineer at <span className="purple"> Mareana Inc.</span> with a
            B.Tech from <span className="purple"> IIT Kharagpur (2024)</span>.
            Originating from the city of waterfalls, Ranchi, Jharkhand, I have
            2.5+ years of experience building scalable backend systems,
            distributed microservices, and agentic AI solutions for
            pharmaceutical manufacturing, along with earlier work in credit
            analysis, industrial safety, and supply chain platforms.{" "}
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
