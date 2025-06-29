import React, { useState } from "react";
import { Col, Row } from "react-bootstrap";
import { CgCPlusPlus } from "react-icons/cg";
import {
  DiJavascript1,
  DiReact,
  DiNodejs,
  DiMongodb,
  DiPython,
  DiGit,
  DiBootstrap,
  DiHtml5,
  DiMysql,
  DiRedis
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
  SiTensorflow,
  SiPytorch,
  SiKubernetes,
  SiTailwindcss,
  SiVite,
  SiPrisma,
  SiSupabase,
  SiVercel,
  SiFirebase,
  SiMicrosoftazure,
  SiGooglecloud,
  SiElasticsearch,
  SiRabbitmq,
  SiNestjs,
  SiStorybook,
  SiJest,
  SiCypress,
  SiSocketdotio
} from "react-icons/si";
import { TbBrandGolang } from "react-icons/tb";

function Techstack() {
  const [activeCategory, setActiveCategory] = useState("languages");

  const categories = [
    { key: "languages", label: "Languages" },
    { key: "backend", label: "Backend" },
    { key: "frontend", label: "Frontend" },
    { key: "database", label: "Database" },
    { key: "cloud", label: "Cloud & DevOps" },
    { key: "aiml", label: "AI/ML" }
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
                <DiJavascript1 />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>JavaScript</p>
              </Col>
              <Col xs={4} md={2} className="tech-icons">
                <SiTypescript />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>TypeScript</p>
              </Col>
              <Col xs={4} md={2} className="tech-icons">
                <CgCPlusPlus />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>C++</p>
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
                <SiFlask />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>Flask</p>
              </Col>
              <Col xs={4} md={2} className="tech-icons">
                <DiNodejs />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>Node.js</p>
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
                <DiBootstrap />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>Bootstrap</p>
              </Col>
              <Col xs={4} md={2} className="tech-icons">
                <DiHtml5 />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>HTML5</p>
              </Col>
            </Row>
        )}

        {/* Database & Storage */}
        {activeCategory === "database" && (
            <Row style={{ justifyContent: "center", paddingBottom: "30px" }}>
              <Col xs={4} md={2} className="tech-icons">
                <DiMysql />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>MySQL</p>
              </Col>
              <Col xs={4} md={2} className="tech-icons">
                <DiMongodb />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>MongoDB</p>
              </Col>
              <Col xs={4} md={2} className="tech-icons">
                <DiRedis />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>Redis</p>
              </Col>
              <Col xs={4} md={2} className="tech-icons">
                <SiElasticsearch />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>Elasticsearch</p>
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
                <SiMicrosoftazure />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>Azure</p>
              </Col>
              <Col xs={4} md={2} className="tech-icons">
                <SiKubernetes />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>Kubernetes</p>
              </Col>
              <Col xs={4} md={2} className="tech-icons">
                <DiGit />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>Git</p>
              </Col>
            </Row>
        )}

        {/* AI/ML & Data Processing */}
        {activeCategory === "aiml" && (
            <Row style={{ justifyContent: "center", paddingBottom: "30px" }}>
              <Col xs={4} md={2} className="tech-icons">
                <SiApachekafka />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>Kafka</p>
              </Col>
              <Col xs={4} md={2} className="tech-icons">
                <SiRabbitmq />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>RabbitMQ</p>
              </Col>
              <Col xs={4} md={2} className="tech-icons">
                <SiJest />
                <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>Jest</p>
              </Col>
            </Row>
        )}
      </div>
    </div>
  );
}

export default Techstack;
