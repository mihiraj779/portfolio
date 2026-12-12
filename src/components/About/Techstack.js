import React, { useState } from "react";
import { Col, Row } from "react-bootstrap";
import { CgCPlusPlus } from "react-icons/cg";
import {
  DiJavascript1,
  DiReact,
  DiNodejs,
  DiPython,
  DiGit,
  DiMysql,
  DiRedis,
  DiJava,
  DiPostgresql
} from "react-icons/di";
import {
  SiTypescript,
  SiFastapi,
  SiNextdotjs,
  SiGraphql,
  SiRedux,
  SiAmazonaws,
  SiApachekafka,
  SiFlask,
  SiExpress,
  SiKubernetes,
  SiElasticsearch,
  SiDocker,
  SiJenkins,
  SiMui,
  SiAmazonsqs,
  SiGithub
} from "react-icons/si";
import { BsRobot, BsStars, BsCursorFill } from "react-icons/bs";
import { TbBrain } from "react-icons/tb";

function Techstack() {
  const [activeCategory, setActiveCategory] = useState("languages");

  const categories = [
    { key: "languages", label: "Languages" },
    { key: "backend", label: "Backend" },
    { key: "frontend", label: "Frontend" },
    { key: "database", label: "Databases & Messaging" },
    { key: "cloud", label: "Cloud & DevOps" },
    { key: "aiml", label: "AI & GenAI" }
  ];

  return (
    <div style={{ position: "relative", zIndex: 5 }}>
        <div className="d-flex justify-content-center mb-4" style={{ flexWrap: "wrap" }}>
        {categories.map((category) => (
          <button
            key={category.key}
            onClick={() => setActiveCategory(category.key)}
            style={{
              backgroundColor: activeCategory === category.key ? "#c770f0" : "transparent",
              border: "1px solid #c770f0",
              color: activeCategory === category.key ? "white" : "#c770f0",
              margin: "2px",
              borderRadius: "15px",
              fontSize: "0.9rem",
              padding: "8px 16px",
              cursor: "pointer",
              transition: "all 0.3s ease",
              outline: "none"
            }}
            onMouseEnter={(e) => {
              if (activeCategory !== category.key) {
                e.target.style.backgroundColor = "#c770f0";
                e.target.style.color = "white";
                e.target.style.transform = "scale(1.02)";
              }
            }}
            onMouseLeave={(e) => {
              if (activeCategory !== category.key) {
                e.target.style.backgroundColor = "transparent";
                e.target.style.color = "#c770f0";
                e.target.style.transform = "scale(1)";
              }
            }}
          >
            {category.label}
          </button>
        ))}
      </div>

        <div style={{ minHeight: "200px" }}>
        {/* Programming Languages */}
        {activeCategory === "languages" && (
            <Row style={{ justifyContent: "center", paddingBottom: "30px" }}>
              <Col xs={4} md={2} className="tech-icons">
                <DiPython />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>Python</p>
              </Col>
              <Col xs={4} md={2} className="tech-icons">
                <DiJava />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>Java</p>
              </Col>
              <Col xs={4} md={2} className="tech-icons">
                <CgCPlusPlus />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>C/C++</p>
              </Col>
              <Col xs={4} md={2} className="tech-icons">
                <DiJavascript1 />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>JavaScript</p>
              </Col>
              <Col xs={4} md={2} className="tech-icons">
                <SiTypescript />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>TypeScript</p>
              </Col>
            </Row>
        )}

        {/* Backend Technologies */}
        {activeCategory === "backend" && (
            <Row style={{ justifyContent: "center", paddingBottom: "30px" }}>
              <Col xs={4} md={2} className="tech-icons">
                <SiFastapi />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>FastAPI</p>
              </Col>
              <Col xs={4} md={2} className="tech-icons">
                <DiNodejs />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>Node.js</p>
              </Col>
              <Col xs={4} md={2} className="tech-icons">
                <SiExpress />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>Express.js</p>
              </Col>
              <Col xs={4} md={2} className="tech-icons">
                <SiFlask />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>Flask</p>
              </Col>
              <Col xs={4} md={2} className="tech-icons">
                <SiGraphql />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>GraphQL</p>
              </Col>
            </Row>
        )}

        {/* Frontend Technologies */}
        {activeCategory === "frontend" && (
            <Row style={{ justifyContent: "center", paddingBottom: "30px" }}>
              <Col xs={4} md={2} className="tech-icons">
                <DiReact />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>React</p>
              </Col>
              <Col xs={4} md={2} className="tech-icons">
                <SiRedux />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>Redux</p>
              </Col>
              <Col xs={4} md={2} className="tech-icons">
                <SiNextdotjs />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>Next.js</p>
              </Col>
              <Col xs={4} md={2} className="tech-icons">
                <SiMui />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>Material UI</p>
              </Col>
            </Row>
        )}

        {/* Databases & Messaging */}
        {activeCategory === "database" && (
            <Row style={{ justifyContent: "center", paddingBottom: "30px" }}>
              <Col xs={4} md={2} className="tech-icons">
                <DiPostgresql />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>PostgreSQL</p>
              </Col>
              <Col xs={4} md={2} className="tech-icons">
                <DiRedis />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>Redis</p>
              </Col>
              <Col xs={4} md={2} className="tech-icons">
                <SiApachekafka />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>Kafka</p>
              </Col>
              <Col xs={4} md={2} className="tech-icons">
                <SiAmazonsqs />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>AWS SQS</p>
              </Col>
              <Col xs={4} md={2} className="tech-icons">
                <SiElasticsearch />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>Elasticsearch</p>
              </Col>
              <Col xs={4} md={2} className="tech-icons">
                <DiMysql />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>MySQL</p>
              </Col>
            </Row>
        )}

        {/* Cloud & DevOps */}
        {activeCategory === "cloud" && (
            <Row style={{ justifyContent: "center", paddingBottom: "30px" }}>
              <Col xs={4} md={2} className="tech-icons">
                <SiAmazonaws />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>AWS</p>
              </Col>
              <Col xs={4} md={2} className="tech-icons">
                <SiDocker />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>Docker</p>
              </Col>
              <Col xs={4} md={2} className="tech-icons">
                <SiKubernetes />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>Kubernetes</p>
              </Col>
              <Col xs={4} md={2} className="tech-icons">
                <SiJenkins />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>Jenkins</p>
              </Col>
              <Col xs={4} md={2} className="tech-icons">
                <DiGit />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>Git</p>
              </Col>
            </Row>
        )}

        {/* AI & GenAI */}
        {activeCategory === "aiml" && (
            <Row style={{ justifyContent: "center", paddingBottom: "30px" }}>
              <Col xs={4} md={2} className="tech-icons">
                <BsRobot />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>Agentic AI</p>
              </Col>
              <Col xs={4} md={2} className="tech-icons">
                <TbBrain />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>LLM Integration</p>
              </Col>
              <Col xs={4} md={2} className="tech-icons">
                <BsStars />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>Claude</p>
              </Col>
              <Col xs={4} md={2} className="tech-icons">
                <SiGithub />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>GitHub Copilot</p>
              </Col>
              <Col xs={4} md={2} className="tech-icons">
                <BsCursorFill />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>Cursor</p>
              </Col>
            </Row>
        )}
      </div>
    </div>
  );
}

export default Techstack;
