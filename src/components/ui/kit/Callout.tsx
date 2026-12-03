import type { ReactNode } from "react";
import "./kit.css";

export type CalloutTone = "info" | "warning" | "danger" | "success";

export interface CalloutProps {
  tone?: CalloutTone;
  badge?: string;
  title: string;
  children: ReactNode;
}

export function Callout({
  tone = "info",
  badge,
  title,
  children,
}: CalloutProps) {
  return (
    <div className={`ui-callout ui-callout--${tone}`} role="note">
      {badge && <span className="ui-callout__badge">{badge}</span>}
      <div className="ui-callout__content">
        <p className="ui-callout__title">{title}</p>
        <div className="ui-callout__body">{children}</div>
      </div>
    </div>
  );
}
