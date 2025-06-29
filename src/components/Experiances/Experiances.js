import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ExperianceCard from "./ExperianceCards";
import Particle from "../Particle";
import Honeywell from "../../Assets/Experiances/hon.png";
import AZ from "../../Assets/Experiances/AZ.png";
import SWG from "../../Assets/Experiances/SWG.png";
import sam from "../../Assets/Experiances/sam.png";



function Experiances() {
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
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={12} className="project-card">
            <ExperianceCard
              imgPath="https://media.licdn.com/dms/image/v2/D4E0BAQF-VgctdgoSHg/company-logo_200_200/B4EZXYNcRrHMAQ-/0/1743089157542/mareana_logo?e=1756944000&v=beta&t=NxtMmIWl2c6lIMt8JmSS4oB_kvNYd4OJC2m5_xSAevI"
              isBlog={false}
              title="Mareana Inc., Bengaluru | Associate Software Engineer"
              description="Oct 24 - Present: Leading development of critical microservices for pharmaceutical manufacturing. Built a FastAPI microservice for batch release management, enabling users to manage requirements and rules with alerting and role-based access control. Implemented endpoints for requirements, rules, and molecule-site mappings with user-defined manual/automated classification. Developed Complaint Signal Detection system to identify critical signals in high-volume complaint datasets through AI and manual rules. Redesigned Genealogy System using yWorks for hierarchical data visualization, enabling end-to-end traceability from raw materials to finished goods. Created Adaptation System with PID-based simulation using Python and Kafka, received Spot Award for rapid delivery."
            />
          </Col>

          <Col md={12} className="project-card">
            <ExperianceCard
              imgPath="https://media.licdn.com/dms/image/v2/D560BAQGWZJW-LxoXFQ/company-logo_200_200/B56ZakDEy_HUAM-/0/1746508992838/namaste_credit_logo?e=1756944000&v=beta&t=kY2d-hvCVhw17zY7z4YzQ_4_BDkvUGsUI9euDxYcLOI"
              isBlog={false}
              title="Namaste Credit, Bengaluru | Software Engineer"
              description="Jun 24 - Jul 24: Contributed to the Credit Analysis Memorandum platform for banks to assess loan proposals, incorporating risk and insurance evaluations. Developed insurance modules in Next.js, capturing nominee details for both general and life insurance with support for online/offline modes. Designed and implemented GraphQL APIs for CRUD operations and deviation handling, including multi-level officer approvals and rejections. Integrated AWS S3 for secure storage of insurance and deviation data, enabling dynamic loan approval based on penetration scoring."
            />
          </Col>

          <Col md={12} className="project-card">
            <ExperianceCard
              imgPath="https://media.licdn.com/dms/image/v2/C560BAQFW-aAZ4mGwIg/company-logo_200_200/company-logo_200_200/0/1630662614792?e=1756944000&v=beta&t=ks3hOHVYrsr2E1CdBm6IjB1FHKyYxHamQQy1NXM9i-I"
              isBlog={false}
              title="Bidaal, Bengaluru | Software Developer Intern"
              description="Feb 24 - May 24: Enhanced the Bidaal camera lens system for improving efficiency, safety, and compliance in industrial environments. Developed an interactive drawing and annotation tool using HTML Canvas to mark and highlight safety violations on live industrial camera feeds. Revamped company's website using Next.js and React, adding dynamic video controls for camera switching and playback speed management. Engineered a Nest.js backend with MySQL to securely map camera streams to users via unique IDs, enhancing data access control. Implemented a data caching mechanism to prefetch adjacent pages, reducing server load and improving application responsiveness."
            />
          </Col>

          <Col md={12} className="project-card">
            <ExperianceCard
              imgPath={Honeywell}
              isBlog={false}
              title="Honeywell International Inc., Bengaluru | Software Engineer Intern"
              description="May 23 - Jul 23: Enhanced the UX and efficiency of the Tracking Portal, a SaaS-based solution used by 1000+ European tobacco distributors. Designed and implemented an 8-page React.js interface, enhancing data visibility and UX by incorporating new user-centric features. Upgraded the supply chain dashboard with dynamic charts and time-series graphs to visualize product compliance status over time. Optimized transaction and transloading workflows by integrating five advanced filtering options with detailed product-level attributes. Integrated Localytics for A/B testing and behavioral analytics, enabling teams to monitor user engagement and optimize portal performance."
            />
          </Col>

          <Col md={12} className="project-card">
            <ExperianceCard
              imgPath={AZ}
              isBlog={false}
              title="AlgoZenith | Mentor"
              description="Mentored students at AlgoZenith in Data Structures and Algorithms through chats, providing both conceptual support and career guidance. Actively contributed to the Ed-Tech platform's mission of revolutionizing programming education in India and beyond. Engaged with over 500 students, guiding them through their DSA journey and conducted insightful guest sessions offering valuable advice on technical rounds and interviews. Rigorously tested and verified solutions for 100+ questions on the mock test platform during beta testing phase."
            />
          </Col>

          <Col md={12} className="project-card">
            <ExperianceCard
              imgPath={SWG}
              isBlog={false}
              title="Student Welfare Group, IIT Kharagpur | Academic Mentor"
              description="Served as a Student Academic Mentor, becoming the go-to person for five freshmen in the junior batch, offering support on academic and personal fronts within the campus. Led over 500 first-year UG students from diverse backgrounds in PDS Doubt Sessions as a Mentor for Programming and Data Structures. Navigated through the intricacies of the C Programming language, covering fundamental concepts such as Arrays, Pointers, Structures, and Linked Lists."
            />
          </Col>

          <Col md={12} className="project-card">
            <ExperianceCard
              imgPath={sam}
              isBlog={false}
              title="Samudra Manthan, IIT Kharagpur | Associate Member"
              description="Actively contributed to the annual technical meet for Ocean Engineering and Naval Architecture as an Associate Member at Samudramanthan. Planned and executed the first hybrid Samudramanthan, achieving a remarkable 25% YoY increase in participation through the development of a comprehensive publicity plan. Played a crucial role in coordinating with 23 associates, efficiently managing budget for logistics across more than 8 events and coordinating arrangements for guest speakers."
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Experiances;
