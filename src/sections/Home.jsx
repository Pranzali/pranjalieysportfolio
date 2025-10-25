import React from "react";
import ThreeScene from "../components/ThreeScene.jsx";
import Typewriter from "typewriter-effect";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <section
      id="home"
      className="d-flex align-items-center justify-content-center text-light"
      style={{
        minHeight: "100vh",
        background: "radial-gradient(circle at top left, #0b1221, #060a12 70%)",
        overflow: "hidden",
      }}
    >
      <div className="container py-5">
        <div className="row align-items-center justify-content-center">
          {/* Text Section */}
          <div
            className="col-md-6 mb-5 mb-md-0"
            data-aos="fade-right"
            data-aos-duration="1200"
          >
            <h1 className="fw-bold display-6 mb-3 text-glow">
              <Typewriter
                options={{
                  strings: [
                    "Stop doubting your potential — you already intimidate most!",
                  ],
                  autoStart: true,
                  loop: false,
                  delay: 60,
                }}
              />
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <p className="text-secondary fs-5 mt-4">
                Greetings, I’m{" "}
                <span className="text-info fw-semibold">Pranjali Rakesh Yadav.</span>. <br />
                An intellectual catastrophe and aspiring{" "}
                <span className="text-success">Software Developer Engineer</span>,
                crossing boundaries and blazing trails while enhancing my{" "}
                <span className="text-warning">technical</span> and{" "}
                <span className="text-warning">analytical</span> skills through
                real-world projects, internships, and leadership roles with{" "}
                <span className="text-primary">IEEE</span>.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <a
                href="https://drive.google.com/file/d/1AYfPcPnpnzDjHH_bDYueu6sQUlwZ49IT/view"
                className="btn btn-primary rounded-pill px-4 mt-4 shadow-lg"
              >
                RESUME
              </a>
            </motion.div>
          </div>

          {/* Avatar */}
          <div
            className="col-md-5 text-center"
            data-aos="zoom-in"
            data-aos-duration="1200"
          >
            <div
              style={{
                borderRadius: "20px",
                overflow: "hidden",
                boxShadow: "0 0 40px rgba(102, 204, 255, 0.3)",
                background: "#070b14",
              }}
            >
              <ThreeScene />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
