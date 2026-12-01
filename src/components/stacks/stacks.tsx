import "./stacks.css";

interface StackItem {
  name: string;
  icon: string;
}

const STACKS: StackItem[] = [
  {
    name: "Python",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  },
  {
    name: "Angular",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angular/angular-original.svg",
  },
  {
    name: "React",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  },
  {
    name: "TypeScript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
  },
  {
    name: "JavaScript",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  },
  {
    name: "HTML",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  },
  {
    name: "CSS",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  },
  {
    name: "Docker",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
  },
  {
    name: "Git",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  },
];

export default function Stacks() {
  return (
    <section className="stacks section-card" aria-labelledby="stacks-title">
      <div className="section-heading">
        <h2 id="stacks-title">Main Stacks</h2>
        <span className="section-heading__tag">{STACKS.length} tools</span>
      </div>

      <div className="stacks-grid">
        {STACKS.map((stack) => (
          <div key={stack.name} className="stacks-item">
            <img src={stack.icon} alt={stack.name} loading="lazy" />
            <span>{stack.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
