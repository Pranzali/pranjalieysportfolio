import React from "react";
import { Code, BarChart2, Brush, Settings, MessageCircle, Compass } from "lucide-react";

const skillsData = [
  { title: "Programming Languages", icon: <Code />, skills: ["C", "HTML", "CSS", "JavaScript", "Java", "SQL"] },
  { title: "Data Science & Analysis", icon: <BarChart2 />, skills: ["MyExcel", "NumPy", "Pandas"] },
  { title: "Designing Tools", icon: <Brush />, skills: ["Canva", "Figma", "Draw.io"] },
  { title: "Developer Tools & Concepts", icon: <Settings />, skills: ["Linux", "Git/GitHub", "OOPs"] },
  { title: "Soft Skills", icon: <MessageCircle />, skills: ["Leadership", "Communication", "Adaptability", "Public Speaking"] },
  { title: "Management Skills", icon: <Compass />, skills: ["Time Management", "Teamwork", "Event Organisation"] },
];

export default function Skills() {
  return (
    <section id="skills" className="py-5 text-light" style={{ background: "radial-gradient(circle at bottom right, #060a12, #0b1221 70%)" }}>
      <div className="container text-center">
        <h2 className="fw-bold mb-5 text-primary">Skills & Tools</h2>
        <div className="row justify-content-center">
          {skillsData.map((cat, index) => (
            <div key={index} className="col-md-4 mb-4" data-aos="fade-up" data-aos-delay={index * 100}>
              <div className="p-4 rounded-4 shadow-lg h-100" style={{ background: "#0d1526", boxShadow: "0 0 25px rgba(0, 200, 255, 0.15)" }}>
                <div className="icon mb-3 text-info fs-2">{cat.icon}</div>
                <h5 className="fw-semibold mb-3 text-info">{cat.title}</h5>
                <ul className="list-unstyled">
                  {cat.skills.map((skill, i) => (
                    <li
                      key={i}
                      className="py-2 mb-2 rounded-pill"
                      style={{
                        background: "linear-gradient(90deg, rgba(0,255,255,0.1), rgba(0,0,0,0.2))",
                        animation: "glowMove 3s infinite ease-in-out",
                        color: "#bcdfff",
                      }}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes glowMove {
          0% { box-shadow: 0 0 5px rgba(0,255,255,0.3); }
          50% { box-shadow: 0 0 20px rgba(0,255,255,0.6); }
          100% { box-shadow: 0 0 5px rgba(0,255,255,0.3); }
        }
      `}</style>
    </section>
  );
}
