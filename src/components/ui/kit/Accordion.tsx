import { useState } from "react";
import "./kit.css";

export interface AccordionItemData {
  id: string;
  question: string;
  answer: string;
}

export interface AccordionProps {
  items: AccordionItemData[];
  defaultOpenId?: string;
}

export function Accordion({ items, defaultOpenId }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? null);

  const toggle = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <div className="ui-accordion">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className={
              isOpen ? "ui-accordion__item is-open" : "ui-accordion__item"
            }
          >
            <button
              type="button"
              className="ui-accordion__trigger"
              aria-expanded={isOpen}
              onClick={() => toggle(item.id)}
            >
              <span>{item.question}</span>
              <span className="ui-accordion__chevron" aria-hidden="true">
                +
              </span>
            </button>
            {isOpen && <div className="ui-accordion__panel">{item.answer}</div>}
          </div>
        );
      })}
    </div>
  );
}
