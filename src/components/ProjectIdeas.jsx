import './ProjectIdeas.css'

export default function ProjectIdeas({ projects }) {
  if (!projects || projects.length === 0) {
    return <p>No project ideas generated. Try again.</p>
  }

  return (
    <div className="project-list">
      {projects.map((project, index) => (
        <div key={index} className="project-card">
          <div className="project-header">
            <span className="project-number">{index + 1}</span>
            <div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-category">{project.category}</p>
            </div>
          </div>

          <p className="project-description">{project.description}</p>

          <div className="project-meta">
            <div className="meta-item">
              <strong>Estimated Cost:</strong> {project.estimatedCost}
            </div>
            <div className="meta-item">
              <strong>Time:</strong> {project.estimatedTime}
            </div>
          </div>

          <div className="project-section">
            <h4>Math Concepts Reinforced</h4>
            <div className="concept-tags">
              {project.mathConcepts.map((concept, i) => (
                <span key={i} className="concept-tag">{concept}</span>
              ))}
            </div>
          </div>

          <div className="project-section">
            <h4>Materials Needed</h4>
            <ul className="materials-list">
              {project.materials.map((item, i) => (
                <li key={i}>
                  {item.name}
                  {item.cost && <span className="material-cost"> — {item.cost}</span>}
                  {item.reusable && <span className="reusable-badge">Reusable</span>}
                </li>
              ))}
            </ul>
          </div>

          <div className="project-section">
            <h4>Steps</h4>
            <ol className="steps-list">
              {project.steps.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </div>

          {project.mathConnections && (
            <div className="project-section math-connections">
              <h4>How This Teaches the Math</h4>
              <p>{project.mathConnections}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
