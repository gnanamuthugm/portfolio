import React, { useState, useEffect } from "react";
import "./EmploymentDetails.css";
import Particle from "../Particle";
import { employmentData } from "../../data/employmentData";
import {
  getDurationParts,
  fmt,
} from "../../utils/experienceUtils";

function DurationBadge({ startStr, endStr }) {
  const { years, months } = getDurationParts(startStr, endStr);
  const yearLine = fmt(years, "year");
  const monthLine = fmt(months, "month");

  return (
    <div className="duration-badge">
      {yearLine && <span className="dur-line">{yearLine}</span>}
      {monthLine && <span className="dur-line">{monthLine}</span>}
    </div>
  );
}

function EmploymentDetails() {
  const [, forceUpdate] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => forceUpdate((n) => n + 1), 60000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section>
      <Particle />
      <div className="timeline-container">
        <div className="title-row">
          <h1 className="timeline-title">
            🧑‍💻 Employment Details
            {/* <span className="total-exp-inline">
              {yearPart && <span className="total-exp-value">{yearPart}</span>}
              {monthPart && (
                <span className="total-exp-value">{monthPart}</span>
              )}
            </span> */}
          </h1>
        </div>

        <div className="timeline">
          {employmentData.map((exp, index) => (
            <div
              key={index}
              className={`timeline-item ${index % 2 === 0 ? "left" : "right"}`}
            >
              <div className="period-box end">{exp.end}</div>

              <div
                className="content"
                style={{
                  backgroundColor:
                    exp.color === "green"
                      ? "#28a745"
                      : exp.color === "blue"
                        ? "#1e90ff"
                        : exp.color === "orange"
                          ? "#ffa500"
                          : "#ffff00",
                }}
              >
                <h3>{exp.company}</h3>
                <h4>{exp.role}</h4>
                <div className="badge-row">
                  <DurationBadge startStr={exp.start} endStr={exp.end} />

                  <div className="location-badge">
                    <span className="location-icon">📍</span>
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              {exp.employerDetails && (
                <div
                  className={`employer-box employer-box-${exp.company.toLowerCase().replace(/\s+/g, '-')}`}
                  style={{
                    backgroundColor:
                      exp.color === "green"
                        ? "#28a745"
                        : exp.color === "blue"
                          ? "#1e90ff"
                          : exp.color === "orange"
                            ? "#ffa500"
                            : "#ffff00",
                  }}
                >
                  <div className="employer-detail-badge">
                    <div className="employer-detail-center">
                      <strong>Employment Type:</strong> {exp.employerDetails.employmentType}
                    </div>
                    <div className="employer-details-row">
                      <div className="employer-details-column">
                        <div className="employer-detail-section-title">Manager Details:</div>
                        <div className="employer-detail-item">
                          <strong>Name:</strong> {exp.employerDetails.supervisorName}
                        </div>
                        <div className="employer-detail-item">
                          <strong>No:</strong> {exp.employerDetails.supervisorPhone}
                        </div>
                        <div className="employer-detail-item">
                          <strong>Mail ID:</strong> {exp.employerDetails.supervisorEmail}
                        </div>
                      </div>
                      <div className="employer-details-column">
                        <div className="employer-detail-section-title">HR Details:</div>
                        <div className="employer-detail-item">
                          <strong>Name:</strong> {exp.employerDetails.hrName}
                        </div>
                        <div className="employer-detail-item">
                          <strong>No:</strong> {exp.employerDetails.hrPhone}
                        </div>
                        <div className="employer-detail-item">
                          <strong>Mail ID:</strong> {exp.employerDetails.hrEmail}
                        </div>
                      </div>
                    </div>
                    <div className="employer-detail-center">
                      <strong>Leaving Reason:</strong> {exp.employerDetails.leavingReason}
                    </div>
                  </div>
                </div>
              )}

              <div className="period-box start">{exp.start}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default EmploymentDetails;
