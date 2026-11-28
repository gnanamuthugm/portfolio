import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import Electric from "../../Assets/Projects/electric_outage.png";
import Healthcare from "../../Assets/Projects/healthcare.png";
import DoctorDirectory from "../../Assets/Projects/Doctor_directory.png";
import PrescriptionRefill from "../../Assets/Projects/Prescription_refill.png";
import BloodDonation from "../../Assets/Projects/blood_donation.png";
import InsuranceClaim from "../../Assets/Projects/insurance.png";
import DentalClinic from "../../Assets/Projects/dental_clinic.png";
import hr from '../../Assets/Projects/Human_resource.webp'
import ecommerce from '../../Assets/Projects/Ecommerce.webp'
import sysco from '../../Assets/Projects/sysco.avif'
import servicedesk  from '../../Assets/Projects/OIP.webp'


function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works </strong>
        </h1>
        <p style={{ color: "white" }}>
          Here are a few projects I've worked on recently.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={3} className="project-card">
            <ProjectCard
              imgPath={servicedesk}
              isBlog={false}
              title="One Service Desk"
              description="IT Service Desk Automation solution to streamline support operations, manage service requests, track incidents, and automate ticket management with centralized request handling."
            />
          </Col>

          <Col md={3} className="project-card">
            <ProjectCard
              imgPath={sysco}
              isBlog={false}
              title="Sysco Foods"
              description="Enterprise solution for Sysco Foods to streamline business operations, improve workflow efficiency, and simplify data management with user-friendly features."
            />
          </Col>
          <Col md={3} className="project-card">
            <ProjectCard
              imgPath={ecommerce}
              isBlog={false}
              title="Ecommerce Voice & Chat Bot"
              description="Conversational AI voice and chatbots for e-commerce to handle product inquiries, order tracking, returns, and customer support with backend API integration."
            />
          </Col>
          <Col md={3} className="project-card">
            <ProjectCard
              imgPath={hr}
              isBlog={false}
              title="HR Voice & Chat Bot"
              description="HR voice and chatbot assistants to handle employee queries like leave balance, payroll, onboarding, and HR policies with backend API integration."
            />
          </Col>
          <Col md={3} className="project-card">
            <ProjectCard
              imgPath={Healthcare}
              isBlog={false}
              title="Healthcare Appointment Assistant"
              description="Virtual assistant using Dialogflow CX to help patients schedule appointments, access lab results, and reschedule visits with webhook integration."
            />
          </Col>

          {/* <Col md={4} className="project-card">
            <ProjectCard
              imgPath={Covid}
              isBlog={false}
              title="COVID Vaccination"
              description="Developed a smart voice/chat assistant for viewing vaccination slots, downloading certificates, and rescheduling appointments. Powered by Dialogflow CX with a custom Node.js webhook integration."
            />
          </Col> */}

          <Col md={3} className="project-card">
            <ProjectCard
              imgPath={Electric}
              isBlog={false}
              title="Electric Outage Reporting"
              description="IVR solution for electric utility customers to report outages and receive SMS updates using Dialogflow CX, Cloud Functions, and Twilio."
            />
          </Col>

          <Col md={3} className="project-card">
            <ProjectCard
              imgPath={DoctorDirectory}
              isBlog={false}
              title="Doctor Directory & FAQs"
              description="Very relevant. The bot helps users find doctors, check availability, and answer common medical questions — ideal for a “Doctor Directory & FAQ” tool."
            />
          </Col>

          <Col md={3} className="project-card">
            <ProjectCard
              imgPath={PrescriptionRefill}
              isBlog={false}
              title="Prescription Refill Assistant"
              description="Pharmacy automation assistant for refills, eligibility checks, status notifications, and pharmacy system integration."
            />
          </Col>

          <Col md={3} className="project-card">
            <ProjectCard
              imgPath={BloodDonation}
              isBlog={false}
              title="Blood Donation"
              description="Blood donation scheduling with donor matching by type and location, plus multilingual support."
            />
          </Col>

          <Col md={3} className="project-card">
            <ProjectCard
              imgPath={InsuranceClaim}
              isBlog={false}
              title="Insurance Claim Assistant"
              description="Voicebot to guide users through insurance claims, check statuses, and upload documents."
            />
          </Col>
          <Col md={3} className="project-card">
            <ProjectCard
              imgPath={DentalClinic}
              isBlog={false}
              title="Dental Clinic Virtual Assistant"
              description="Dental clinic bot for scheduling cleanings, oral hygiene Q&A, and SMS/email reminders."
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
