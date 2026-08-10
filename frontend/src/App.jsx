import { useEffect, useState } from "react";
import "./App.css";

function App() {

  // ===============================
  // PROJECT STATE
  // ===============================

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  // ===============================
  // CONTACT FORM STATE
  // ===============================

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [formStatus, setFormStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);


  // ===============================
  // FETCH PROJECTS FROM LIVE BACKEND
  // ===============================

  useEffect(() => {

    const fetchProjects = async () => {

      try {

        const response = await fetch(
          "https://myportfolio-backend-wios.onrender.com/api/projects"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch projects");
        }

        const data = await response.json();

        setProjects(data);

      } catch (error) {

        console.error(
          "Error fetching projects:",
          error
        );

        setError("Unable to load projects.");

      } finally {

        setLoading(false);

      }

    };

    fetchProjects();

  }, []);


  // ===============================
  // HANDLE FORM INPUT
  // ===============================

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

  };


  // ===============================
  // HANDLE CONTACT FORM SUBMIT
  // ===============================

  const handleSubmit = async (e) => {

    e.preventDefault();

    setSubmitting(true);
    setFormStatus("");

    try {

      const response = await fetch(
        "https://myportfolio-backend-wios.onrender.com/api/messages",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {

        throw new Error(
          data.message || "Failed to send message"
        );

      }

      setFormStatus(
        "Message sent successfully! ✅"
      );

      setFormData({
        name: "",
        email: "",
        message: "",
      });

    } catch (error) {

      console.error(
        "Error sending message:",
        error
      );

      setFormStatus(
        "Failed to send message. Please try again."
      );

    } finally {

      setSubmitting(false);

    }

  };


  // ===============================
  // UI
  // ===============================

  return (

    <div className="portfolio">


      {/* ================= NAVBAR ================= */}

      <nav className="navbar">

        <div className="logo">
          MyPortfolio
        </div>

        <div className="nav-links">

          <a href="#home">
            Home
          </a>

          <a href="#about">
            About
          </a>

          <a href="#skills">
            Skills
          </a>

          <a href="#projects">
            Projects
          </a>

          <a href="#contact">
            Contact
          </a>

        </div>

      </nav>


      {/* ================= HERO SECTION ================= */}

      <section
        id="home"
        className="hero"
      >

        <div className="hero-content">

          <p className="greeting">
            Hello, I'm
          </p>

          <h1>
            SATHYA PRIYA B
          </h1>

          <h2>
            Full Stack Developer | AI & ML Enthusiast
          </h2>

          <p className="hero-description">
            I am a final-year Information Technology student passionate
            about Full Stack Development, Artificial Intelligence and
            Machine Learning. I build responsive web applications and
            intelligent solutions that solve real-world problems.
          </p>


          {/* HERO BUTTONS */}

          <div className="hero-buttons">

            <a
              href="#projects"
              className="btn primary-btn"
            >
              View My Projects
            </a>

            <a
              href="#contact"
              className="btn secondary-btn"
            >
              Contact Me
            </a>

          </div>


          {/* SOCIAL BUTTONS */}

          <div className="social-links">

            <a
              href="https://www.linkedin.com/in/sathya-priyab"
              target="_blank"
              rel="noopener noreferrer"
              className="linkedin-btn"
            >
              LinkedIn
            </a>

            <a
              href="https://github.com/Sathya-242006"
              target="_blank"
              rel="noopener noreferrer"
              className="github-btn"
            >
              GitHub
            </a>

          </div>

        </div>

      </section>


      {/* ================= ABOUT SECTION ================= */}

      <section
        id="about"
        className="section"
      >

        <h2 className="section-title">
          About Me
        </h2>

        <p className="section-text">
          I am a final-year Information Technology student with a
          strong interest in Full Stack Development, Artificial
          Intelligence and Machine Learning. I enjoy developing
          responsive web applications, working with databases and
          building machine learning solutions for real-world problems.
          I am continuously improving my technical and problem-solving
          skills through practical projects and hands-on learning.
        </p>

      </section>


      {/* ================= SKILLS SECTION ================= */}

      <section
        id="skills"
        className="section skills-section"
      >

        <h2 className="section-title">
          My Skills
        </h2>

        <div className="skills-container">

          <div className="skill-card">
            Java
          </div>

          <div className="skill-card">
            HTML
          </div>

          <div className="skill-card">
            CSS
          </div>

          <div className="skill-card">
            JavaScript
          </div>

          <div className="skill-card">
            React.js
          </div>

          <div className="skill-card">
            Node.js
          </div>

          <div className="skill-card">
            Express.js
          </div>

          <div className="skill-card">
            MongoDB
          </div>

          <div className="skill-card">
            MySQL
          </div>

          <div className="skill-card">
            Python
          </div>

          <div className="skill-card">
            Machine Learning
          </div>

          <div className="skill-card">
            Artificial Intelligence
          </div>

        </div>

      </section>


      {/* ================= PROJECTS SECTION ================= */}

      <section
        id="projects"
        className="section"
      >

        <h2 className="section-title">
          My Projects
        </h2>

        <div className="projects-container">


          {/* LOADING */}

          {loading && (

            <p className="project-message">
              Loading projects...
            </p>

          )}


          {/* ERROR */}

          {error && (

            <p className="project-message error-message">
              {error}
            </p>

          )}


          {/* NO PROJECTS */}

          {!loading &&
            !error &&
            projects.length === 0 && (

              <p className="project-message">
                No projects available.
              </p>

            )}


          {/* PROJECTS FROM MONGODB ATLAS */}

          {!loading &&
            !error &&
            projects.map((project) => (

              <div
                className="project-card"
                key={project._id}
              >

                <h3>
                  {project.title}
                </h3>

                <p>
                  {project.description}
                </p>


                {/* TECHNOLOGIES */}

                <div className="tech-stack">

                  {project.technologies &&
                    project.technologies.map(
                      (technology, index) => (

                        <span key={index}>
                          {technology}
                        </span>

                      )
                    )}

                </div>


                {/* PROJECT LINKS */}

                <div className="project-links">

                  {project.githubLink && (

                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub
                    </a>

                  )}

                  {project.liveLink && (

                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live Demo
                    </a>

                  )}

                </div>

              </div>

            ))}

        </div>

      </section>


      {/* ================= CONTACT SECTION ================= */}

      <section
        id="contact"
        className="section contact-section"
      >

        <h2 className="section-title">
          Contact Me
        </h2>

        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>

          <button
            type="submit"
            className="btn primary-btn"
            disabled={submitting}
          >

            {submitting
              ? "Sending..."
              : "Send Message"}

          </button>


          {formStatus && (

            <p className="form-status">
              {formStatus}
            </p>

          )}

        </form>

      </section>


      {/* ================= FOOTER ================= */}

      <footer className="footer">

        <p>
          © 2026 SATHYA PRIYA B. All Rights Reserved.
        </p>

      </footer>

    </div>

  );

}

export default App;