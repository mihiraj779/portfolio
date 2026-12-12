import React from "react";
import { Container } from "react-bootstrap";
import ExperianceCard from "./ExperianceCards";
import Particle from "../Particle";
import Honeywell from "../../Assets/Experiances/hon.png";
import AZ from "../../Assets/Experiances/AZ.png";
import SWG from "../../Assets/Experiances/SWG.png";
import sam from "../../Assets/Experiances/sam.png";
import Mareana from "../../Assets/Experiances/mareana.png";
import NamasteCredit from "../../Assets/Experiances/namaste_credit.jpg";
import Bidaal from "../../Assets/Experiances/bidaal.png";

const WORK = [
  {
    imgPath: Mareana,
    role: "Software Engineer",
    company: "Mareana Inc.",
    location: "Bengaluru",
    period: "Oct 2024 – Present",
    current: true,
    projects: [
      {
        name: "Electronic Batch Record (eBRx)",
        stack: ["FastAPI", "WebSockets", "PostgreSQL", "Redis"],
        points: [
          "Architected and led backend development of a metadata-driven rule engine powering enterprise Electronic Batch Records, replacing paper-based documentation and cutting record preparation time by 35% through dynamic form generation, validations, calculations, and workflow automation.",
          "Engineered real-time collaborative editing using WebSockets with role-based record locking, live synchronization, and conflict resolution, eliminating version-conflict rework across concurrent manufacturing teams.",
          "Designed resilient auto-save, recovery, and persistence mechanisms alongside RBAC and cross-record business logic; drove unit/integration test coverage via SonarQube to 85%, reducing production defects and manual QA effort by 25%.",
        ],
      },
      {
        name: "Batch Release Module – Agentic AI & Manufacturing Intelligence",
        stack: ["FastAPI", "AWS SQS", "PostgreSQL", "AI Agents"],
        points: [
          "Designed an AI-powered agentic rule-generation framework to translate business requirements into configurable QC validation rules, automating rule authoring and reducing manual configuration effort.",
          "Developed specialized document intelligence agents for null-value detection, strikeout identification, range validation, and margin-note extraction, automating document-level QC checks and improving batch compliance verification.",
          "Architected an event-driven multi-agent orchestration pipeline using FastAPI microservices and AWS SQS to coordinate agent execution, rule evaluation, signature verification, and multi-stage batch certification workflows, reducing manual quality-check effort by 40%.",
          "Implemented requirement-rule traceability, reviewer notifications, and exception-resolution workflows, accelerating exception resolution by 30% and reducing batch certification turnaround time by 20%.",
        ],
      },
    ],
  },
  {
    imgPath: NamasteCredit,
    role: "Software Engineer",
    company: "Namaste Credit",
    location: "Bengaluru",
    period: "Jun 2024 – Jul 2024",
    stack: ["Next.js", "GraphQL", "AWS S3"],
    points: [
      "Contributed to the Credit Analysis Memorandum platform for banks to assess loan proposals, incorporating risk and insurance evaluations.",
      "Developed insurance modules in Next.js, capturing nominee details for both general and life insurance with support for online/offline modes.",
      "Designed and implemented GraphQL APIs for CRUD operations and deviation handling, including multi-level officer approvals and rejections.",
      "Integrated AWS S3 for secure storage of insurance and deviation data, enabling dynamic loan approval based on penetration scoring.",
    ],
  },
  {
    imgPath: Bidaal,
    role: "Software Developer Intern",
    company: "Bidaal",
    location: "Remote",
    period: "Feb 2024 – May 2024",
    stack: ["NestJS", "Next.js", "HTML Canvas", "MySQL"],
    points: [
      "Built an industrial annotation platform using HTML Canvas and NestJS for real-time identification and tracking of safety violations across live camera feeds.",
      "Revamped the company's website using Next.js and React, adding dynamic video controls for camera switching and playback speed management.",
      "Designed backend services with MySQL to securely map camera streams to users via unique IDs, enhancing data access control.",
      "Implemented a caching mechanism to prefetch adjacent pages, reducing server load and improving application responsiveness.",
    ],
  },
  {
    imgPath: Honeywell,
    role: "Software Engineer Intern",
    company: "Honeywell International Inc.",
    location: "Bengaluru",
    period: "May 2023 – Jul 2023",
    stack: ["React", "Localytics", "Data Visualization"],
    points: [
      "Built an 8-page React interface for a SaaS supply chain portal serving 1000+ European distributors, improving compliance monitoring through interactive dashboards.",
      "Upgraded the supply chain dashboard with dynamic charts and time-series graphs to visualize product compliance status over time.",
      "Optimized transaction and transloading workflows by integrating five advanced filtering options with detailed product-level attributes.",
      "Integrated Localytics for A/B testing and behavioral analytics, enabling teams to monitor user engagement and optimize portal performance.",
    ],
  },
];

const LEADERSHIP = [
  {
    imgPath: AZ,
    role: "Mentor",
    company: "AlgoZenith",
    points: [
      "Mentored 500+ students in Data Structures and Algorithms, providing conceptual support and career guidance, and conducted guest sessions on technical interviews.",
      "Tested and verified solutions for 100+ questions on the mock test platform during its beta phase.",
    ],
  },
  {
    imgPath: SWG,
    role: "Academic Mentor",
    company: "Student Welfare Group, IIT Kharagpur",
    points: [
      "Go-to mentor for five freshmen on academic and personal fronts within the campus.",
      "Led 500+ first-year students in Programming and Data Structures doubt sessions covering arrays, pointers, structures, and linked lists in C.",
    ],
  },
  {
    imgPath: sam,
    role: "Associate Member",
    company: "Samudra Manthan, IIT Kharagpur",
    points: [
      "Planned and executed the first hybrid Samudramanthan, achieving a 25% YoY increase in participation through a comprehensive publicity plan.",
      "Coordinated 23 associates and managed logistics budget across 8+ events, including arrangements for guest speakers.",
    ],
  },
];

function Experiances() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container className="exp-container">
        <h1 className="project-heading">
          Work <strong className="purple">Experience</strong>
        </h1>
        <p className="exp-subtitle">
          From React dashboards to agentic AI pipelines in production.
        </p>
        <div className="timeline">
          {WORK.map((item) => (
            <ExperianceCard key={item.company} {...item} />
          ))}
        </div>

        <h2 className="project-heading exp-section-title">
          Leadership & <strong className="purple">Mentoring</strong>
        </h2>
        <div className="timeline">
          {LEADERSHIP.map((item) => (
            <ExperianceCard key={item.company} {...item} />
          ))}
        </div>
      </Container>
    </Container>
  );
}

export default Experiances;
