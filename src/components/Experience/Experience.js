import React, { useState, useEffect } from "react";
import "./Experience.css";
import Particle from "../Particle";
import { employmentData } from "../../data/employmentData";
import {
  getDurationParts,
  fmt,
  calcTotalExp,
} from "../../utils/experienceUtils";

// Two-line badge: "1 year" on first line, "6 months" on second line
// If exactly 12 months → shows "1 year" only (no "0 months")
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

function Experience() {
  // Re-render every minute so "Present" company auto-updates month by month
  const [, forceUpdate] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => forceUpdate((n) => n + 1), 60000);
    return () => clearInterval(timer);
  }, []);

  const { yearPart, monthPart } = calcTotalExp(employmentData);

  return (
    <section>
      <Particle />
      <div className="timeline-container">
        {/* ── Title + Total Experience box ── */}
        <div className="title-row">
          <h1 className="timeline-title">
            🧑‍💻 My Experience
            <span className="total-exp-inline">
              {yearPart && <span className="total-exp-value">{yearPart}</span>}
              {monthPart && (
                <span className="total-exp-value">{monthPart}</span>
              )}
            </span>
          </h1>
        </div>

        {/* ── Timeline ── */}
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
                {/* <DurationBadge startStr={exp.start} endStr={exp.end} /> */}
                {/* <div className="badge-row">
                  <DurationBadge startStr={exp.start} endStr={exp.end} />
                  <div className="location-badge">📍 {exp.location}</div>
                </div> */}
                <div className="badge-row">
                  <DurationBadge startStr={exp.start} endStr={exp.end} />

                  <div className="location-badge">
                    <span className="location-icon">📍</span>
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              <div className="period-box start">{exp.start}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;
