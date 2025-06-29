import React, { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import Particle from "../Particle";
import Techstack from "./Techstack";
import Aboutcard from "./AboutCard";
import laptopImg from "../../Assets/about.png";
import Toolstack from "./Toolstack";

function About() {
  const [activeTab, setActiveTab] = useState("techstack");

  return (
    <Container fluid className="about-section">
      <Particle />
      <Container>
        <Row style={{ justifyContent: "center", padding: "10px" }}>
          <Col
            md={7}
            style={{
              justifyContent: "center",
              paddingTop: "30px",
              paddingBottom: "50px",
            }}
            className="fade-in"
          >
            <h1 style={{ fontSize: "2.1em", paddingBottom: "20px" }}>
              Know Who <strong className="purple">I'M</strong>
            </h1>
            <Aboutcard />
          </Col>
          <Col
            md={5}
            style={{ paddingTop: "120px", paddingBottom: "50px" }}
            className="about-img fade-in"
          >
            <img src={laptopImg} alt="about" className="img-fluid" />
          </Col>
        </Row>
        
        <div id="skills-section" style={{ position: "relative", zIndex: 10 }}>
          <h1 className="project-heading fade-in" style={{ textAlign: "center", marginBottom: "30px" }}>
            Professional <strong className="purple">Skills & Tools</strong>
          </h1>

          {/* Tab Navigation */}
          <Row className="justify-content-center">
            <Col md={12}>
              <div className="d-flex justify-content-center mb-4" style={{ flexWrap: "wrap" }}>
                <button
                  onClick={() => setActiveTab("techstack")}
                  style={{
                    backgroundColor: activeTab === "techstack" ? "#623686" : "transparent",
                    border: "2px solid #623686",
                    color: activeTab === "techstack" ? "white" : "#623686",
                    margin: "5px",
                    borderRadius: "25px",
                    fontWeight: "600",
                    padding: "10px 20px",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    outline: "none"
                  }}
                  onMouseEnter={(e) => {
                    if (activeTab !== "techstack") {
                      e.target.style.backgroundColor = "#623686";
                      e.target.style.color = "white";
                      e.target.style.transform = "scale(1.05)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (activeTab !== "techstack") {
                      e.target.style.backgroundColor = "transparent";
                      e.target.style.color = "#623686";
                      e.target.style.transform = "scale(1)";
                    }
                  }}
                >
                  💻 Technical Skills
                </button>
                <button
                  onClick={() => setActiveTab("toolstack")}
                  style={{
                    backgroundColor: activeTab === "toolstack" ? "#623686" : "transparent",
                    border: "2px solid #623686",
                    color: activeTab === "toolstack" ? "white" : "#623686",
                    margin: "5px",
                    borderRadius: "25px",
                    fontWeight: "600",
                    padding: "10px 20px",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    outline: "none"
                  }}
                  onMouseEnter={(e) => {
                    if (activeTab !== "toolstack") {
                      e.target.style.backgroundColor = "#623686";
                      e.target.style.color = "white";
                      e.target.style.transform = "scale(1.05)";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (activeTab !== "toolstack") {
                      e.target.style.backgroundColor = "transparent";
                      e.target.style.color = "#623686";
                      e.target.style.transform = "scale(1)";
                    }
                  }}
                >
                  🛠️ Development Tools
                </button>
              </div>

              <div style={{ marginTop: "20px" }}>
                {activeTab === "techstack" && (
                  <div className="fade-in">
                    <Techstack />
                  </div>
                )}
                {activeTab === "toolstack" && (
                  <div className="fade-in">
                    <Toolstack />
                  </div>
                )}
              </div>
            </Col>
          </Row>
        </div>

        {/* <Github /> */}
      </Container>
    </Container>
  );
}

export default About;
