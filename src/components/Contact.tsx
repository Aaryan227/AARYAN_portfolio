import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Email</h4>
            <p>
              <a href="mailto:aryanhail12345@gmail.com" data-cursor="disable">
                aryanhail12345@gmail.com
              </a>
            </p>
            <h4>Phone</h4>
            <p>
              <a href="tel:+917505420940" data-cursor="disable">
                +91-7505420940
              </a>
            </p>
            <h4>Education</h4>
            <p>B.Tech in Computer Science, 2026</p>
            <p>GPA: 7.41/10</p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/aryanhail123"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Github <MdArrowOutward />
            </a>
            <a
              href="https://www.linkedin.com/in/aryan-kumar12345"
              target="_blank"
              data-cursor="disable"
              className="contact-social"
            >
              Linkedin <MdArrowOutward />
            </a>
            <h4>Certifications</h4>
            <p>Prompt Design in Vertex AI — Google Cloud, 2025</p>
            <p>Python 3 Bootcamp — Lernx, Apr 2025</p>
            <p>Python for Data Science — Lernx, Apr 2025</p>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Aaryan Kumar</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
