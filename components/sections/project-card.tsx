import type { Project } from "@/lib/content";

// Imagens de projeto tem 2:1 (1360 x 680) e sao recortadas em 16:9 pelo CSS.
const IMAGE_WIDTH = 1360;
const IMAGE_HEIGHT = 680;
const IMAGE_SIZES = "(min-width: 1024px) 40vw, (min-width: 640px) 55vw, 85vw";

export function ProjectCard({ project, visitLabel }: { project: Project; visitLabel: string }) {
  return (
    <>
      <div className="project-media">
        {/* Com `output: "export"`, o next/image nao gera srcset; um <img>
            comum entrega as versoes responsivas em WebP. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.image}
          srcSet={project.imageSrcSet}
          sizes={project.imageSrcSet ? IMAGE_SIZES : undefined}
          width={IMAGE_WIDTH}
          height={IMAGE_HEIGHT}
          alt={project.imageAlt}
          loading="lazy"
          decoding="async"
          className="project-image absolute inset-0"
        />
      </div>
      <div className="project-content">
        <h3 className="project-title">{project.name}</h3>
        <p className="project-description">{project.description}</p>
        {project.tags.length > 0 && (
          <ul className="project-meta">
            {project.tags.map((tag) => (
              <li key={tag} className="project-chip">
                {tag}
              </li>
            ))}
          </ul>
        )}
        {project.url && (
          <a href={project.url} target="_blank" rel="noreferrer" className="project-link">
            {visitLabel}
          </a>
        )}
      </div>
    </>
  );
}
