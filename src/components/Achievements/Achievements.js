import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import AchievementCard from "./AchievementCards";
import Particle from "../Particle";
import IIT_Kharagpur_Logo from "../../Assets/Achievements/pp.png";
import NCO from "../../Assets/Achievements/NCO.png";
import IMO from "../../Assets/Achievements/IMO.png";
import SCS from "../../Assets/Achievements/SCS.png";
import MCS from "../../Assets/Achievements/MCS.jpg";

function Achievements() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        {/* <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p> */}
        <Col style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Row md={12} className="project-card">
            <AchievementCard
              imgPath={IIT_Kharagpur_Logo}
              index={0}
              isBlog={false}
              title="Mrs. Sagarika Mukherjee Memorial and Vinod and Kiran Jain Best Student Award"
              description="Awarded with Mrs. Sagarika Mukherjee Memorial and Vinod and Kiran Jain Best Student Award by IIT Kharagpur for all-round excellence. This prestigious recognition reflects outstanding academic achievements, active engagement in campus life, and holistic development. The award acknowledges dedication to excellence across multiple facets of university life including academics, leadership, and community involvement."
            />
          </Row>

          <Row md={12} className="project-card">
            <AchievementCard
              imgPath={IMO}
              index={1}
              isBlog={false}
              title="Mathematics Olympiad (SOF) - International Rank 104"
              description="Achieved International Rank 104 in the SOF Mathematics Olympiad among millions of participants worldwide. Also qualified for the Chanakya Fellowship Programme and received the Ritesh Ranjan Scholarship, being selected among the top 30 out of 10,000 applicants. This achievement showcases exceptional mathematical aptitude and problem-solving skills on a global platform."
            />
          </Row>

          <Row md={12} className="project-card">
            <AchievementCard
              imgPath={IIT_Kharagpur_Logo}
              index={2}
              isBlog={false}
              title="Ritesh Ranjan Memorial Scholarship (Year 2022-2024) - IIT Kharagpur"
              description="Received the Ritesh Ranjan Scholarship, being selected among the top 3 out of 1000 applicants. This achievement showcases exceptional academic excellence and commitment to continuous learning and improvement."
            />
          </Row>

          <Row md={12} className="project-card">
            <AchievementCard
              imgPath={NCO}
              index={3}
              isBlog={false}
              title="National Cyber Olympiad"
              description="Attained an international rank of 69 and secured a Zonal Rank of 5 among 1.2 million+ participants in the SOF National Cyber Olympiad 2019, demonstrating excellence in Computer Science and IT. This achievement highlights early passion and proficiency in technology and programming concepts."
            />
          </Row>

          <Row md={12} className="project-card">
            <AchievementCard
              imgPath={SCS}
              index={4}
              isBlog={false}
              title="AISSCE (XII) Academic Excellence (XIIth)"
              description="Achieved 94.80% in AISSCE (XII) examination from Surendranath Centenary School in 2020. Honored with Academic Excellence Award for outstanding performance in competitive exams like IIT JEE and inter-school competitions. This accomplishment reflects strong preparation for engineering entrance examinations and commitment to academic excellence."
            />
          </Row>

          <Row md={12} className="project-card">
            <AchievementCard
              imgPath={MCS}
              index={5}
              isBlog={false}
              title="ICSE (X) Academic Excellence (Xth)"
              description="Achieved 94.20% in ICSE (X) examination from Mount Carmel School, Ranchi in 2018. Received the Academic Excellence Award, securing the 3rd rank among 250 students in the tenth ICSE examination. This accomplishment reflects early commitment to academic excellence and establishes a strong foundation for future achievements."
            />
          </Row>

          <Row md={12} className="project-card">
            <AchievementCard
              imgPath={IIT_Kharagpur_Logo}
              index={6}
              isBlog={false}
              title="Position of Responsibility & Extra-Curricular Achievements"
              description="Cadet at National Cadet Corps for 2 years (2020-2021): Mentored 3 freshmen under the aegis of Dean of Students Affairs, IIT Kharagpur. Campus winner: Gold winning team of choreography of Rajendra Prasad Hall in the General Championship 2022, competing among 20+ halls. These achievements demonstrate leadership skills, teamwork, and active participation in campus life."
            />
          </Row>
        </Col>
      </Container>
    </Container>
  );
}

export default Achievements;
