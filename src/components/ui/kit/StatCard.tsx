import "./kit.css";

export type StatTone = "primary" | "secondary" | "tertiary";

export interface StatCardProps {
  value: string;
  label: string;
  detail?: string;
  tone?: StatTone;
}

export function StatCard({
  value,
  label,
  detail,
  tone = "primary",
}: StatCardProps) {
  return (
    <div className={`ui-stat-card ui-stat-card--${tone}`}>
      <span className="ui-stat-card__value">{value}</span>
      <span className="ui-stat-card__label">{label}</span>
      {detail && <p className="ui-stat-card__detail">{detail}</p>}
    </div>
  );
}
