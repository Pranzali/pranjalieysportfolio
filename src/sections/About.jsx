import React from "react";
import { motion } from "framer-motion";
import MotionWrapper from "../components/MotionWrapper";

const timeline = [
  {
    year: "2022",
    event:
      "Started Engineering (CSE). Served as Class Representative and T&P Coordinator, organized 5 events during Technotsav Fest, and managed 2 open campus drives for 1000+ students.",
  },
  {
    year: "2023",
    event:
      "Appointed Event Co-head and Volunteer at Koshish Club under Student Council forum suiGENERiS. Led college event planning, digital literacy initiatives, and outreach to rural schools.",
  },
  {
    year: "2024",
    event:
      "Won 'Ultimate Socio-Technocrat' at Abhyudaya, appointed as Joint Secretary – IEEE Student Branch, IEEE Xtreme 18.0 & IEEE Day Ambassador. Managed event operations, promoted global IEEE activities, completed Data Analyst Internship at LGPS Hybrid Pvt. Ltd and Virtual Developer Internship with Google for Developers.",
  },
  {
    year: "2025",
    event:
      "Chairperson – IEEE Student Branch. Leading high-impact global IEEE events and initiatives as IEEE Day 2025 Ambassador.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-5 text-light" style={{ background: "#0a0f1d" }}>
      <div className="container">
        <MotionWrapper>
          <h2 className="text-center fw-bold mb-5 text-info">About Me</h2>
          <div className="row align-items-start">
            <div className="col-md-6 mb-4">
              {[
                "At the intersection of technology, leadership, and community-building, I am a passionate Computer Science undergrad focused on Java development, graphic design, and IEEE volunteering.",
                "As Chairperson of the IEEE Student Branch at S.B. Jain Institute of Technology, I lead initiatives that transform technical learning into real-world impact. Representing my institute globally as IEEE Day Ambassador (2024–25) and IEEEXtreme 18.0 Ambassador, I’ve hosted seminars, hackathons, and literacy drives bridging tech and social growth.",
                "With hands-on experience in Android Development, Data Analytics, and Deep Learning-based medical imaging, I’m eager to contribute as a Java Developer or Software Analyst.",
              ].map((para, i) => (
                <motion.p
                  key={i}
                  className="text-secondary"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: i * 0.3 }}
                  viewport={{ once: true }}
                >
                  {para}
                </motion.p>
              ))}
            </div>

            <div className="col-md-6">
              <div className="timeline position-relative ps-4">
                {timeline.map((t, i) => (
                  <motion.div
                    key={i}
                    className="mb-4 d-flex align-items-start"
                    initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: i * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div
                      style={{ 
                        width: 14,
                        height: 14,
                        borderRadius: "50%",
                        background: "#c7eaffff",
                        marginRight: 12,
                        marginTop: 6,
                      }}
                    />
                    <div>
                      <h6 className="fw-bold text-info mb-1">{t.year}</h6>
                      <p className="text-muted mb-0">{t.event}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </MotionWrapper>
      </div>
    </section>
  );
}
