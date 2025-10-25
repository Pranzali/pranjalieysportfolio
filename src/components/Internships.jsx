import React from "react";

export default function Internships() {
  return (
    <section id="internships" className="py-5 text-light" style={{ background: "#070b14" }}>
      <div className="container">
        <h2 className="fw-bold text-center mb-5 text-info">My Internships</h2>
        <div className="row justify-content-center">
          {[
            {
              title: "Data Analyst Intern – LGPS Hybrid Energy Pvt. Ltd.",
              desc: "Led project on real-time surveillance using Python & OpenCV. Developed tracking dashboards improving data efficiency.",
            },
            {
              title: "Virtual Developer Intern – Google for Developers",
              desc: "Built functional Android UIs using Kotlin & Jetpack Compose, improving app responsiveness.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="col-md-5 mb-4"
              data-aos="zoom-in"
              data-aos-delay={i * 200}
            >
              <div className="intern-card card bg-dark text-light shadow-lg border-0">
                <div className="card-body">
                  <h5 className="text-info fw-bold mb-2">{item.title}</h5>
                  <p className="text-secondary mb-0">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .intern-card {
          transition: all 0.3s ease;
        }
        .intern-card:hover {
          transform: translateY(-8px) rotate(-1deg);
          box-shadow: 0 0 25px rgba(0, 255, 255, 0.3);
        }
      `}</style>
    </section>
  );
}
