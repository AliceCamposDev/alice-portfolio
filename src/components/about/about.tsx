import "./about.css";

interface ProfileInfoItem {
  label: string;
  value: string;
}

type SocialAccent = "github" | "linkedin" | "youtube";

interface SocialLink {
  name: string;
  href: string;
  accent: SocialAccent;
}

const PROFILE_INFO: ProfileInfoItem[] = [
  { label: "Languages", value: "English & Portuguese" },
  { label: "Location", value: "Brazil" },
  { label: "Age", value: "23yo" },
];

const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "GitHub",
    href: "https://github.com/alicecamposdev",
    accent: "github",
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/alicecamposdev",
    accent: "linkedin",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@alicecamposdev",
    accent: "youtube",
  },
];

export default function About() {
  return (
    <section className="about section-card" aria-label="Sobre e links sociais">
      <div className="about-list">
        {PROFILE_INFO.map((item) => (
          <div key={item.label} className="about-item">
            <span className="about-item__label">{item.label}</span>
            <span className="about-item__value">{item.value}</span>
          </div>
        ))}
      </div>

      <div className="about-buttons">
        {SOCIAL_LINKS.map((social) => (
          <a
            key={social.name}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className={`about-btn about-btn--${social.accent}`}
          >
            <span>{social.name}</span>
            <span className="about-btn__arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
