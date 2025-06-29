import React, { useState } from "react";
import { Col, Row } from "react-bootstrap";
import {
  SiVisualstudiocode,
  SiPostman,
  SiGit,
  SiOpenai,
  SiDocker,
  SiJenkins,
  SiSonarqube,
  SiAmazonaws,
  SiMysql,
  SiGithub,
  SiGitlab,
  SiNotion,
  SiDiscord,
  SiFigma,
  SiTableau,
  SiNetlify,
  SiMongodb,
  SiRedis,
  SiElasticsearch,
  SiGrafana,
  SiPrometheus,
  SiKubernetes,
  SiMicrosoftazure,
  SiBitbucket,
  SiVercel,
  SiMicrosoftteams
} from "react-icons/si";

function Toolstack() {
  const [activeToolCategory, setActiveToolCategory] = useState("development");

  const categories = [
    { key: "development", label: "Development" },
    { key: "devops", label: "DevOps" },
    { key: "cloud", label: "Cloud & Data" },
    { key: "collaboration", label: "Collaboration" }
  ];

  return (
    <div style={{ position: "relative", zIndex: 5 }}>
      {/* Sub-tabs for Tool Categories */}
      <div className="d-flex justify-content-center mb-4" style={{ flexWrap: "wrap" }}>
        {categories.map((category) => (
          <button
            key={category.key}
            onClick={() => setActiveToolCategory(category.key)}
            style={{
              backgroundColor: activeToolCategory === category.key ? "#c770f0" : "transparent",
              border: "1px solid #c770f0",
              color: activeToolCategory === category.key ? "white" : "#c770f0",
              margin: "2px",
              borderRadius: "15px",
              fontSize: "0.9rem",
              padding: "8px 16px",
              cursor: "pointer",
              transition: "all 0.3s ease",
              outline: "none"
            }}
            onMouseEnter={(e) => {
              if (activeToolCategory !== category.key) {
                e.target.style.backgroundColor = "#c770f0";
                e.target.style.color = "white";
                e.target.style.transform = "scale(1.02)";
              }
            }}
            onMouseLeave={(e) => {
              if (activeToolCategory !== category.key) {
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
        {/* Development Environment */}
        {activeToolCategory === "development" && (
          <Row style={{ justifyContent: "center", paddingBottom: "30px" }}>
            <Col xs={4} md={2} className="tech-icons">
              <SiVisualstudiocode />
              <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>VS Code</p>
            </Col>
            <Col xs={4} md={2} className="tech-icons">
              <SiGit />
              <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>Git</p>
            </Col>
            <Col xs={4} md={2} className="tech-icons">
              <SiBitbucket />
              <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>Bitbucket</p>
            </Col>
            <Col xs={4} md={2} className="tech-icons">
              <SiPostman />
              <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>Postman</p>
            </Col>
            <Col xs={4} md={2} className="tech-icons">
              <SiSonarqube />
              <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>SonarQube</p>
            </Col>
          </Row>
        )}

        {/* DevOps & Deployment */}
        {activeToolCategory === "devops" && (
          <Row style={{ justifyContent: "center", paddingBottom: "30px" }}>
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
          </Row>
        )}

        {/* Cloud Platforms & Database */}
        {activeToolCategory === "cloud" && (
          <Row style={{ justifyContent: "center", paddingBottom: "30px" }}>
            <Col xs={4} md={2} className="tech-icons">
              <SiAmazonaws />
              <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>AWS</p>
            </Col>
            <Col xs={4} md={2} className="tech-icons">
              <SiMysql />
              <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>MySQL</p>
            </Col>
            <Col xs={4} md={2} className="tech-icons">
              <SiMongodb />
              <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>MongoDB</p>
            </Col>
            <Col xs={4} md={2} className="tech-icons">
              <SiRedis />
              <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>Redis</p>
            </Col>
            <Col xs={4} md={2} className="tech-icons">
              <SiElasticsearch />
              <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>Elasticsearch</p>
            </Col>
            <Col xs={4} md={2} className="tech-icons">
              <SiGrafana />
              <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>Grafana</p>
            </Col>
            <Col xs={4} md={2} className="tech-icons">
              <SiPrometheus />
              <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>Prometheus</p>
            </Col>
            <Col xs={4} md={2} className="tech-icons">
              <SiTableau />
              <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>Tableau</p>
            </Col>
          </Row>
        )}

        {/* Collaboration & Productivity */}
        {activeToolCategory === "collaboration" && (
          <Row style={{ justifyContent: "center", paddingBottom: "30px" }}>
            <Col xs={4} md={2} className="tech-icons">
              <SiMicrosoftteams />
              <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>Teams</p>
            </Col>
            <Col xs={4} md={2} className="tech-icons">
              <SiDiscord />
              <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>Discord</p>
            </Col>
            <Col xs={4} md={2} className="tech-icons">
              <SiNotion />
              <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>Notion</p>
            </Col>
            <Col xs={4} md={2} className="tech-icons">
              <SiFigma />
              <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>Figma</p>
            </Col>
            <Col xs={4} md={2} className="tech-icons">
              <SiOpenai />
              <p style={{ fontSize: "14px", marginTop: "10px", color: "#c770f0" }}>OpenAI</p>
            </Col>
          </Row>
        )}
      </div>
    </div>
  );
}

export default Toolstack;
