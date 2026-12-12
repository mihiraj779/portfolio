import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import AchievementCard from "./AchievementCards";
import Particle from "../Particle";
import IIT_Kharagpur_Logo from "../../Assets/Achievements/pp.png";
import NCO from "../../Assets/Achievements/NCO.png";
import IMO from "../../Assets/Achievements/IMO.png";
import SCS from "../../Assets/Achievements/SCS.png";
import MCS from "../../Assets/Achievements/MCS.jpg";
import Codeforces from "../../Assets/Achievements/codeforces.svg";
import Mareana from "../../Assets/Experiances/mareana.png";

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
              imgPath={Mareana}
              index={0}
              isBlog={false}
              title="Mareana Awards & Hackathon Winner 2026"
              description="Two-time Spot Award recipient at Mareana Inc. Received the Impact Maker Team Award for the Electronic Batch Record (eBRx) product and the Ace Alliance Team Award for the Batch Release module. Won the Mareana Hackathon 2026 with Team Titation for building a Requirement Management & Traceability solution."
            />
          </Row>

          <Row md={12} className="project-card">
            <AchievementCard
              imgPath={Codeforces}
              index={1}
              isBlog={false}
              title="Competitive Programming - Codeforces Expert (Max Rating 1610)"
              description="Reached Expert on Codeforces with a maximum rating of 1610 and achieved Global Rank 587 in Codeforces Round #897. Secured Global Rank 73 in CodeChef June Lunchtime. Reflects strong problem-solving ability and command of data structures and algorithms."
            />
          </Row>

          <Row md={12} className="project-card">
            <AchievementCard
              imgPath={IIT_Kharagpur_Logo}
              index={2}
              isBlog={false}
              title="Best All-Rounder Award - IIT Kharagpur"
              description="Awarded the Best All-Rounder Award by IIT Kharagpur (1 recipient per graduating batch), along with the Mrs. Sagarika Mukherjee Memorial Prize and the Vinod & Kiran Jain (1970 Batch) Award. This prestigious recognition reflects outstanding academic achievements, active engagement in campus life, and holistic development. The award acknowledges dedication to excellence across multiple facets of university life including academics, leadership, and community involvement."
            />
          </Row>

          <Row md={12} className="project-card">
            <AchievementCard
              imgPath={IMO}
              index={3}
              isBlog={false}
              title="Mathematics Olympiad (SOF) - International Rank 104"
              description="Achieved International Rank 104 in the SOF Mathematics Olympiad among millions of participants worldwide. Also qualified for the Chanakya Fellowship Programme and received the Ritesh Ranjan Scholarship, being selected among the top 30 out of 10,000 applicants. This achievement showcases exceptional mathematical aptitude and problem-solving skills on a global platform."
            />
          </Row>

          <Row md={12} className="project-card">
            <AchievementCard
              imgPath={IIT_Kharagpur_Logo}
              index={4}
              isBlog={false}
              title="Ritesh Ranjan Memorial Scholarship (Year 2022-2024) - IIT Kharagpur"
              description="Received the Ritesh Ranjan Scholarship, being selected among the top 3 out of 1000 applicants. This achievement showcases exceptional academic excellence and commitment to continuous learning and improvement."
            />
          </Row>

          <Row md={12} className="project-card">
            <AchievementCard
              imgPath={NCO}
              index={5}
              isBlog={false}
              title="National Cyber Olympiad"
              description="Attained an international rank of 69 and secured a Zonal Rank of 5 among 1.2 million+ participants in the SOF National Cyber Olympiad 2019, demonstrating excellence in Computer Science and IT. This achievement highlights early passion and proficiency in technology and programming concepts."
            />
          </Row>

          <Row md={12} className="project-card">
            <AchievementCard
              imgPath={SCS}
              index={6}
              isBlog={false}
              title="AISSCE (XII) Academic Excellence (XIIth)"
              description="Achieved 94.80% in AISSCE (XII) examination from Surendranath Centenary School in 2020. Honored with Academic Excellence Award for outstanding performance in competitive exams like IIT JEE and inter-school competitions. This accomplishment reflects strong preparation for engineering entrance examinations and commitment to academic excellence."
            />
          </Row>

          <Row md={12} className="project-card">
            <AchievementCard
              imgPath={MCS}
              index={7}
              isBlog={false}
              title="ICSE (X) Academic Excellence (Xth)"
              description="Achieved 94.20% in ICSE (X) examination from Mount Carmel School, Ranchi in 2018. Received the Academic Excellence Award, securing the 3rd rank among 250 students in the tenth ICSE examination. This accomplishment reflects early commitment to academic excellence and establishes a strong foundation for future achievements."
            />
          </Row>

          <Row md={12} className="project-card">
            <AchievementCard
              imgPath={IIT_Kharagpur_Logo}
              index={8}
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
