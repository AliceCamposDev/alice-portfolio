import "./projects.css";
import ProjectCard, { type ProjectCardProps } from "../projectCard/projectCard";

const PROJECTS: ProjectCardProps[] = [
    {
    title: "Sequelei QueryPilot",
    subtitle: "Tauri · React · Rust · SQL",
    img: "/assets/project_thumb/sequelei.png",
    links: [
      {
        name: "Ver produto",
        url: "/sequelei",
        internal: true,
      },
      {
        name: "GitHub",
        url: "https://github.com/AliceCamposDev/sequelei-query-pilot",
      },
    ],
    desc: "Desktop SQL Server workspace with Monaco Editor, object explorer, and an AI agent that turns natural language into reviewable SQL queries.",
  },
  {
    title: "Obsidian LLM RAG",
    subtitle: "Python RAG System",
    img: "/assets/project_thumb/obsidianLogo.png",
    links: [
      {
        name: "GitHub",
        url: "https://github.com/AliceCamposDev/obsidian-rag",
      },
    ],
    desc: "Python LLM assistant that answers questions based on the context of a given Obsidian Vault.",
  },
  {
    title: "EvoAbyss",
    subtitle: "React · TypeScript · Genetic AI",
    img: "/assets/project_thumb/evoAbyss.svg",
    links: [
      {
        name: "GitHub",
        url: "https://github.com/AliceCamposDev/evo-abys",
      },
      {
        name: "Live Demo",
        url: "https://evo-abys.vercel.app/",
      },
    ],
    desc: "Bioluminescent creatures evolution simulator powered by a genetic algorithm and real-time canvas rendering.",
  },
  {
    title: "My Portfolio",
    subtitle: "React · TypeScript",
    img: "/assets/project_thumb/kuromi.png",
    links: [
      {
        name: "GitHub",
        url: "https://github.com/AliceCamposDev/alice-portfolio",
      },
      {
        name: "Live Demo",
        url: "https://alice-portfolio-five.vercel.app/",
      },
    ],
    desc: "Personal front-end to showcase my projects, stack, certifications, and UI kit.",
  },
  {
    title: "Guerrilha Urbana",
    subtitle: "Angular Web App",
    img: "/assets/project_thumb/d20.svg",
    links: [
      {
        name: "GitHub",
        url: "https://github.com/AliceCamposDev/rpg-guerrilha-urbana",
      },
      {
        name: "Live Demo",
        url: "https://alicecamposdev.github.io/rpg-guerrilha-urbana/",
      },
    ],
    desc: "Angular website for my TTRPG system to help players navigate game material and automate character sheet creation.",
  },
  {
    title: "Guerrilha Urbana Backend",
    subtitle: "Python · FastAPI",
    img: "/assets/project_thumb/d4.svg",
    links: [
      {
        name: "GitHub",
        url: "https://github.com/AliceCamposDev/rpg-guerrilha-urbana-back",
      },
      {
        name: "Live Demo",
        url: "https://rpg-guerrilha-urbana-back-fastapi.vercel.app/",
      },
    ],
    desc: "Backend to serve the TTRPG rulebook to the front-end as a graph through a REST API.",
  },
  {
    title: "TODO List :/",
    subtitle: "React · Node.js · MongoDB",
    img: "/assets/project_thumb/placeholder.jpg",
    links: [
      {
        name: "Front GitHub",
        url: "https://github.com/AliceCamposDev/Front-TODO-list-Robbyson",
      },
      {
        name: "Back GitHub",
        url: "https://github.com/AliceCamposDev/Back-TODO-list-Robbyson",
      },
    ],
    desc: "Simple full-stack todo list built with React, Node.js, and MongoDB.",
  },
  {
    title: "Rexx Network",
    subtitle: "React · TypeScript",
    img: "/assets/project_thumb/rexxTorneios.png",
    links: [
      {
        name: "GitHub",
        url: "https://github.com/AliceCamposDev/rexx-network",
      },
    ],
    desc: "Website built to organize custom League of Legends championships.",
  },
];

export default function Projects() {
  return (
    <section className="projects section-card" aria-labelledby="projects-title">
      <div className="section-heading">
        <h2 id="projects-title">Projects</h2>
        <span className="section-heading__tag">{PROJECTS.length} repos</span>
      </div>

      <div className="project-grid">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
}
