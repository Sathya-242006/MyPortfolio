const express = require("express");
const Project = require("../models/project");

const router = express.Router();


// ===============================
// GET ALL PROJECTS
// ===============================
router.get("/", async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });

    res.status(200).json(projects);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch projects",
      error: error.message,
    });
  }
});


// ===============================
// GET SINGLE PROJECT
// ===============================
router.get("/:id", async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        message: "Project not found",
      });
    }

    res.status(200).json(project);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch project",
      error: error.message,
    });
  }
});


// ===============================
// CREATE PROJECT
// ===============================
router.post("/", async (req, res) => {
  try {
    const project = new Project(req.body);

    const savedProject = await project.save();

    res.status(201).json(savedProject);
  } catch (error) {
    res.status(400).json({
      message: "Failed to create project",
      error: error.message,
    });
  }
});


// ===============================
// ADD INITIAL PROJECTS
// ===============================
router.post("/seed", async (req, res) => {
  try {
    const projects = [
      {
        title: "Cancer Driver Gene Prediction",
        description:
          "Developed a supervised learning model to predict cancer driver genes using gene-level mutation data. Applied data preprocessing and machine learning techniques to improve prediction performance.",
        technologies: [
          "Python",
          "Machine Learning",
          "Scikit-learn",
          "Pandas",
        ],
        githubLink: "",
        liveLink: "",
      },

      {
        title: "Food Delivery Web Application",
        description:
          "Developed a web-based food delivery application that allows users to explore food items, manage selections and place orders through an interactive interface.",
        technologies: [
          "HTML",
          "CSS",
          "JavaScript",
        ],
        githubLink: "",
        liveLink: "",
      },

      {
        title: "Fluxora",
        description:
          "Developed a MERN-based project management application with secure JWT authentication, protected routes, project management and task management using CRUD operations.",
        technologies: [
          "React",
          "Node.js",
          "Express.js",
          "MongoDB",
          "JWT",
        ],
        githubLink: "",
        liveLink: "",
      },

      {
        title: "Saivorex AI",
        description:
          "AI-powered application developed to solve a practical real-world problem using intelligent technologies and modern application development techniques.",
        technologies: [
          "AI",
          "Machine Learning",
          "Python",
        ],
        githubLink: "",
        liveLink: "",
      },

      {
        title: "Smartphone Sensor-Based Road Quality Prediction",
        description:
          "Developed a machine learning model to predict road quality using smartphone sensor data. Applied Random Forest classification to identify road conditions from sensor-based features.",
        technologies: [
          "Python",
          "Machine Learning",
          "Random Forest",
          "Sensor Data",
        ],
        githubLink: "",
        liveLink: "",
      },
    ];

    const insertedProjects = await Project.insertMany(projects);

    res.status(201).json({
      message: "Projects added successfully",
      count: insertedProjects.length,
      projects: insertedProjects,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to add projects",
      error: error.message,
    });
  }
});


module.exports = router;