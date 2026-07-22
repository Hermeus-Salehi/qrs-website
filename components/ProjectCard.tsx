import type { Project } from "@/content/types";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card" aria-labelledby={`${project.slug}-title`}>
      <div className="project-card__lead">
        <div className="card-label-row">
          <span className="status-label">{project.status}</span>
          <span className="card-index">Featured project / 01</span>
        </div>
        <p className="project-card__summary">{project.summary}</p>
        <h3 id={`${project.slug}-title`}>{project.title}</h3>
        <p className="project-card__description">{project.description}</p>
        <a className="text-link" href={`#${project.slug}-details`}>
          View project overview <span aria-hidden="true">→</span>
        </a>
      </div>

      <div className="project-card__evidence" id={`${project.slug}-details`}>
        <div>
          <span className="evidence-label">Research question</span>
          <p>{project.researchQuestion}</p>
        </div>
        <div>
          <span className="evidence-label">Methods</span>
          <ul className="inline-list" aria-label="Project methods">
            {project.methods.map((method) => (
              <li key={method}>{method}</li>
            ))}
          </ul>
        </div>
        <div className="project-card__states" aria-label="Project output status">
          <span>{project.results}</span>
          <span>Repository coming soon</span>
          <span>Report in development</span>
        </div>
      </div>
    </article>
  );
}

