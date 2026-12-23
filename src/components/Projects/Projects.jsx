
import './Projects.css'

function Projects() {
  return (
    <section className="projects" id="projects">
      <h2>My Projects</h2>

      <div className="projects-container">

        <div className="project-card">
          <h3>Portfolio Website</h3>
          <p>A personal portfolio website made using React and CSS.</p>
        </div>

        <div className="project-card">
          <h3>Todo App</h3>
          <p>A simple todo application using JavaScript and Firebase.</p>
        </div>

        <div className="project-card">
          <h3>Chat App</h3>
          <p>A chat application using React and Firebase Realtime Database.</p>
        </div>

      </div>
    </section>
  )
}

export default Projects
