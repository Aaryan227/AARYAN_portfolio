import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Team Leader – IT</h4>
                <h5>ZeGenX</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Progressed from AI Engineer. Lead a multidisciplinary IT team
              across AI, backend, and frontend development, make technical
              decisions, review deliverables, and guide AI applications, backend
              services, API integrations, and automation workflows.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Java Developer</h4>
                <h5>Kodnest, Bangalore</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Java Developer at Kodnest, Bangalore, from January 2026 to June
              2026.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Python Developer</h4>
                <h5>Oqlous AGI</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Built and optimized backend APIs for an agentic AI platform using
              Python and Flask. Developed custom endpoints for frontend
              workflows, optimized database queries, and suggested architectural
              improvements for performance and scalability.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Python Developer Intern</h4>
                <h5>The Hoping Mind</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Developed RESTful APIs using Flask and contributed to backend
              feature implementation, API testing, deployment, production
              readiness, security, traffic handling, and performance
              improvements.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech Computer Science</h4>
                <h5>L.K. Gujral Punjab Technical University</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Expected graduation in 2026 from the Mohali campus. GPA: 7.41/10.
              Class XII CBSE, Jawahar Navodaya Vidyalaya, Dehradun — 78.4%.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
