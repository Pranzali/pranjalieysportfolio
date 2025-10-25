import React, { useState } from "react";
import { motion } from "framer-motion";

const volunteeringData = [
  {
    title: "Chairperson – IEEE S.B Jain Student Branch", 
    desc: "Leading the student branch, overseeing administrative duties, fostering collaboration, executing various technical and professional high-impact events, mentorship, and innovation across the student community(2025 - 2026).",
    img: "/assets/ieee.png",
  },
  {
    title: "Winner, Ultimate Socio-Technocrat at Abhyudaya",
    desc: "A national-level socio-technical competition organized by Engineering India, where over 800 participants from across the country competed (2024).",
    img: "/assets/abhudaya.png",
  },
  {
    title: "IEEE VOLUNTEERING",
    desc: ":Represented institute globally as IEEE Day 2024–25 and IEEEXtreme 18.0 Ambassador, promoted student participation in technical competitions.",
    img: "/assets/volun.png",
  },
  {
    title: "Event Co-Head – SuiGENERiS (Student Council)",
    desc: "Led event planning, volunteer coordination, and execution of college events, enhancing student engagement and campus life (2023-2024)",
    img: "/assets/sui.png",
  },
  { 
    title: "VOLUNTEER – Koshish Club(Student Council)",
    desc: "Organized literacy drives, tech workshops, and social campaigns fostering education and awarenesssocial outreach programs for rural schools and old-age homes (2023 - 2026).",
    img: "/assets/koshish.png",
  },
  { 
    title: "Intercollegiate Basketball (2024) and Chess (2025) Player: –  Sports Club",
    desc: "Represented college at university-level tournaments in both sports, demonstrating teamwork, strategy, and competitive excellence.",
    img: "/assets/women.png",
  },
  
];

export default function Volunteering() {
  const [selected, setSelected] = useState(null);

  return (
    <section
      id="volunteering"
      className="py-5 text-light"
      style={{
        background: "radial-gradient(circle at top right, #0a0f1d, #060a12 70%)",
      }}
    >
      <div className="container text-center">
        <h2 className="fw-bold mb-5 text-info">Volunteering & Extra-curricular 🌟</h2>

        <div className="row justify-content-center">
          {volunteeringData.map((v, i) => (
            <motion.div
              key={i}
              className="col-md-4 mb-4"
              data-aos="fade-up"
              data-aos-delay={i * 150}
              whileHover={{ scale: 1.05, rotate: 0.5 }}
              transition={{ type: "spring", stiffness: 200 }}
              onClick={() => setSelected(v)}
              style={{ cursor: "pointer" }}
            >
              <div
                className="volunteer-card p-4 rounded-4 shadow-lg h-100"
                style={{
                  background:
                    "linear-gradient(145deg, rgba(10,20,40,0.7), rgba(5,10,20,0.9))",
                  boxShadow: "0 0 20px rgba(0,255,255,0.15)",
                  backdropFilter: "blur(10px)",
                }}
              >
                <h5 className="fw-semibold text-info mb-2">{v.title}</h5>
                <p className="text-secondary small">{v.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {selected && (
          <div
            className="modal fade show d-block"
            style={{
              background: "rgba(0,0,0,0.8)",
              backdropFilter: "blur(5px)",
            }}
            onClick={() => setSelected(null)}
          >
            <div className="modal-dialog modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
              <div className="modal-content bg-transparent border-0 text-light text-center">
                <img
                  src={selected.img}
                  alt={selected.title}
                  className="img-fluid rounded-4 shadow-lg mb-3"
                  style={{
                    maxHeight: "450px",
                    objectFit: "cover",
                    boxShadow: "0 0 30px rgba(0,255,255,0.4)",
                  }}
                />
                <h5 className="text-info fw-bold mb-2">{selected.title}</h5>
                <p className="text-secondary">{selected.desc}</p>
                <button
                  className="btn btn-outline-info mt-3"
                  onClick={() => setSelected(null)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .volunteer-card {
          transition: all 0.4s ease;
        }
        .volunteer-card:hover {
          transform: translateY(-6px) rotate(-0.5deg);
          box-shadow: 0 0 25px rgba(0, 255, 255, 0.4);
        }
      `}</style>
    </section>
  );
}
