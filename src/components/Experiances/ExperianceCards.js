import React from "react";
import Reveal from "../Reveal";

// Wraps numbers like "35%" or "1000+" so impact metrics stand out.
function highlightMetrics(text) {
  return text.split(/(\d[\d,.]*\s?[%+])/g).map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="metric">
        {part}
      </strong>
    ) : (
      part
    )
  );
}

function Points({ points }) {
  return (
    <ul className="exp-points">
      {points.map((point) => (
        <li key={point}>{highlightMetrics(point)}</li>
      ))}
    </ul>
  );
}

function ExperianceCards(props) {
  return (
    <Reveal className="timeline-item">
      <span className={`timeline-dot ${props.current ? "timeline-dot-live" : ""}`} />
      <div className="project-card-view exp-card">
        <div className="exp-header">
          <img src={props.imgPath} alt={`${props.company} logo`} className="exp-logo" />
          <div className="exp-heading">
            <h3 className="exp-role">{props.role}</h3>
            <div className="exp-company">
              {props.company}
              {props.location && <span className="exp-location"> · {props.location}</span>}
            </div>
          </div>
          {props.period && (
            <span className={`exp-period ${props.current ? "exp-period-live" : ""}`}>
              {props.period}
            </span>
          )}
        </div>

        {props.projects &&
          props.projects.map((project) => (
            <div key={project.name} className="exp-project">
              <div className="exp-project-head">
                <h4>{project.name}</h4>
                <div className="exp-chips">
                  {project.stack.map((tech) => (
                    <span key={tech} className="chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <Points points={project.points} />
            </div>
          ))}

        {props.points && <Points points={props.points} />}

        {props.stack && (
          <div className="exp-chips exp-chips-footer">
            {props.stack.map((tech) => (
              <span key={tech} className="chip">
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>
    </Reveal>
  );
}

export default ExperianceCards;
