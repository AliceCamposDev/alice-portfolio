import "./kit.css";

export type FeatureAccent = "primary" | "secondary" | "tertiary";

export interface FeatureCardProps {
  eyebrow: string;
  title: string;
  description: string;
  highlights?: string[];
  accent?: FeatureAccent;
}

export function FeatureCard({
  eyebrow,
  title,
  description,
  highlights,
  accent = "primary",
}: FeatureCardProps) {
  return (
    <article className={`ui-feature-card ui-feature-card--${accent}`}>
      <span className="ui-feature-card__eyebrow">{eyebrow}</span>
      <h3 className="ui-feature-card__title">{title}</h3>
      <p className="ui-feature-card__desc">{description}</p>
      {highlights && highlights.length > 0 && (
        <ul className="ui-feature-card__list">
          {highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </article>
  );
}
