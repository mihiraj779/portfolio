import React, { useEffect, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import homeLogo from "../../Assets/home-main.svg";
import Particle from "../Particle";
import Home2 from "./Home2";
import Type from "./Type";
import Stats from "./Stats";
import { EMAIL, RESUME_URL, RESUME_FILENAME, emailMe } from "../contact";
import { AiOutlineDownload, AiOutlineMail } from "react-icons/ai";
import { openCommandPalette, isMac } from "../CommandPalette";

function Home() {
  const [emailNote, setEmailNote] = useState("");

  const onGetInTouch = (e) => {
    e.preventDefault();
    emailMe()
      .then(() => setEmailNote(`${EMAIL} copied to clipboard`))
      .catch(() => setEmailNote(EMAIL));
  };

  useEffect(() => {
    if (!emailNote) return undefined;
    const timer = setTimeout(() => setEmailNote(""), 4000);
    return () => clearTimeout(timer);
  }, [emailNote]);

  return (
    <section>
      <Container fluid className="home-section" id="home">
        <Particle />
        <Container className="home-content">
          <Row>
            <Col md={7} className="home-header">
              <div className="now-chip fade-in">
                <span className="now-dot" />
                Now building agentic AI for pharma manufacturing @ Mareana
              </div>
              <h1 style={{ paddingBottom: 15 }} className="heading fade-in">
                Hi There!{" "}
                <span className="wave" role="img" aria-labelledby="wave">
                  👋🏻
                </span>
              </h1>

              <h1 className="heading-name fade-in">
                I'M
                <strong className="main-name"> MIHIR RAJ</strong>
              </h1>

              <div className="home-type fade-in">
                <Type />
              </div>

              <div className="hero-cta fade-in">
                <a className="cta-primary" href={RESUME_URL} download={RESUME_FILENAME}>
                  <AiOutlineDownload /> Resume
                </a>
                <a className="cta-ghost" href={`mailto:${EMAIL}`} onClick={onGetInTouch}>
                  <AiOutlineMail /> Get in touch
                </a>
                <button type="button" className="cta-kbd" onClick={openCommandPalette}>
                  <kbd>{isMac ? "⌘" : "Ctrl"}</kbd>
                  <kbd>K</kbd>
                  <span>to explore</span>
                </button>
              </div>
              <p className="cta-note" role="status">{emailNote}</p>
            </Col>

            <Col md={5} style={{ paddingBottom: 20 }} className="fade-in">
              <img
                src={homeLogo}
                alt="home pic"
                className="img-fluid"
                style={{ maxHeight: "450px" }}
              />
            </Col>
          </Row>
          <Stats />
        </Container>
      </Container>
      <div id="about-section">
        <Home2 />
      </div>
    </section>
  );
}

export default Home;
