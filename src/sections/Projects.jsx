import React from "react";

const projects = [
  {
    title: "Object Detection & Tracking for Surveillance",
    desc: "Real-time surveillance using Python, OpenCV & YOLO with web dashboard and alerts.",
    github: "https://github.com/",
  },
  {
    title: "Home Water Monitoring System",
    desc: "IoT-enabled web dashboard built using React, Node.js, and MySQL for tracking home water usage.",
    github: "https://github.com/",
  },
  {
    title: "Portfolio Website",
    desc: "3D interactive portfolio built using React, Three.js, and Bootstrap.",
    github: "https://github.com/",
    live: "https://example.com",
  },
  {
    title: "Liver Segmentation and Tumor Detection (S.B. Jain Institute of Technology, Management and Research, Nagpur)",
    desc: "Developed a deep learning-based system for early detection of Hepatocellular Carcinoma (HCC) using the LiTS dataset applying preprocessing for noise reduction and contrast enhancement, and incorporated a life expectancy estimation module, enabling  potential real-time clinical insights.",
    github: "https://github.com/",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-5 text-light" style={{ background: "#0a0f1d" }}>
      <div className="container">
        <h2 className="fw-bold text-center mb-5 text-info">My Projects 💻</h2>
        <div className="row justify-content-center">
          {projects.map((p, i) => (
            <div className="col-md-4 mb-4" key={i} data-aos="fade-up" data-aos-delay={i * 100}>
              <div
                className="card border-0 h-100 shadow-lg"
                style={{
                  background: "linear-gradient(145deg, #101726, #0a0f1d)",
                  transition: "transform 0.3s, box-shadow 0.3s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              >
                <div className="card-body text-center">
                  <h5 className="card-title text-info fw-bold mb-3">{p.title}</h5>
                  <p className="card-text text-secondary">{p.desc}</p>
                  <div className="mt-3">
                    <a href={p.github} target="_blank" className="btn btn-outline-info btn-sm me-2">
                      View on GitHub
                    </a>
                    {p.live && (
                      <a href={p.live} target="_blank" className="btn btn-primary btn-sm">
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
