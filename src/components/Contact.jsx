import React, { useRef, useState } from "react";
import emailjs from "emailjs-com";
import MotionWrapper from "./MotionWrapper";

const Contact = () => {
  const form = useRef();
  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm("service_mlhjozp", "template_tiyf56r", form.current, "w0QZQV-twlbYy_Pd3")
      .then(
        () => {
          setLoading(false);
          alert("Message sent successfully ✅");
          form.current.reset();
        },
        (error) => {
          setLoading(false);
          console.error(error);
          alert("Failed to send message ❌");
        }
      );
  };

  return (
    <section
      id="contact"
      className="py-5"
      style={{ background: "linear-gradient(145deg, #060a12, #0b1221)" }}
    >
      <MotionWrapper>
        <div className="container">
          <h2 className="text-center fw-bold mb-5 text-info text-glow">Reach Out 📬</h2>

          <div className="row justify-content-center">
            <div className="col-md-8">
              <div
                className="card p-4 rounded-4 shadow-lg border-0"
                style={{
                  background: "rgba(10,15,25,0.9)",
                  boxShadow: "0 0 20px rgba(0,255,255,0.15)",
                  backdropFilter: "blur(8px)",
                }}
              >
                <form ref={form} onSubmit={sendEmail}>
                  <div className="mb-3">
                    <label className="form-label text-info">Name</label>
                    <input name="user_name" className="form-control" required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label text-info">Email</label>
                    <input type="email" name="user_email" className="form-control" required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label text-info">Message</label>
                    <textarea name="message" rows="4" className="form-control" required />
                  </div>
                  <button
                    type="submit"
                    className="btn btn-primary w-100 rounded-pill glow-btn"
                    disabled={loading}
                  >
                    {loading ? "Sending..." : "Send Message"}
                  </button>
                </form>
              </div>
              <div className="text-center mt-3 small text-muted">
                OR email me directly at{" "}
                <a href="mailto:pranjaliy.cse22@sbjit.edu.in" className="text-info">
                  pranjaliy.cse22@sbjit.edu.in
                </a>
              </div>
            </div>
          </div>
        </div>
      </MotionWrapper>

      <style>{`
        .glow-btn {
          box-shadow: 0 0 10px rgba(0,255,255,0.3);
          transition: all 0.3s;
        }
        .glow-btn:hover {
          box-shadow: 0 0 20px rgba(0,255,255,0.5);
          transform: scale(1.02);
        }
      `}</style>
    </section>
  );
};

export default Contact;
