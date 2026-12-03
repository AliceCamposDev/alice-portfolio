import { Link } from "react-router-dom";
import "./projectCard.css";

export interface ProjectLink {
  name: string;
  url: string;
  internal?: boolean;
}

export interface ProjectCardProps {
  title?: string;
  subtitle?: string;
  img?: string;
  links?: ProjectLink[];
  desc?: string;
}

export default function ProjectCard({
  title = "Project Title",
  subtitle = "Project stack",
  img = "/assets/project_thumb/placeholder.jpg",
  links = [
    { name: "GitHub", url: "https://github.com/alicecamposdev" },
    { name: "Live Demo", url: "https://alicecamposdev.github.io" },
  ],
  desc = "Project description",
}: ProjectCardProps) {
  return (
    <article className="project-card">
      <div className="project-card__media">
        <img
          className="project-card__img"
          src={img}
          alt={title}
          loading="lazy"
        />
      </div>

      <div className="project-card__body">
        <div className="project-card__head">
          <h3 className="project-card__title">{title}</h3>
          <span className="project-card__subtitle">{subtitle}</span>
        </div>

        <p className="project-card__desc">{desc}</p>

        {links.length > 0 && (
          <div className="project-card__links">
            {links.map((link) =>
              link.internal ? (
                <Link
                  key={link.url}
                  to={link.url}
                  className="project-card__link"
                >
                  {link.name} →
                </Link>
              ) : (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-card__link"
                >
                  {link.name} ↗
                </a>
              ),
            )}
          </div>
        )}
      </div>
    </article>
  );
}
