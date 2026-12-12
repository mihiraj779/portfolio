import React from "react";
import Card from "react-bootstrap/Card";
import { CgWebsite } from "react-icons/cg";
import Reveal from "../Reveal";

function ProjectCards(props) {
  return (
    <Reveal className="h-100" delay={props.delay}>
      <Card className="project-card-view">
        <Card.Img variant="top" src={props.imgPath} alt={`${props.title} preview`} />
        <Card.Body>
          <Card.Title>{props.title}</Card.Title>
          <Card.Text style={{ textAlign: "justify" }}>
            {props.description}
          </Card.Text>

          {/* ghLink/demoLink on most cards still point at template placeholders, so only verified live links render */}
          {props.liveLink && (
            <a
              className="cta-primary card-cta"
              href={props.liveLink}
              target="_blank"
              rel="noreferrer"
            >
              <CgWebsite /> Live demo
            </a>
          )}
        </Card.Body>
      </Card>
    </Reveal>
  );
}
export default ProjectCards;
