import "./kit.css";

export interface TabOption<T extends string = string> {
  id: T;
  label: string;
  tag?: string;
}

export interface SegmentedTabsProps<T extends string = string> {
  options: TabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel?: string;
}

export function SegmentedTabs<T extends string = string>({
  options,
  value,
  onChange,
  ariaLabel = "Opções",
}: SegmentedTabsProps<T>) {
  return (
    <div className="ui-tabs" role="tablist" aria-label={ariaLabel}>
      {options.map((option) => {
        const isActive = option.id === value;
        return (
          <button
            key={option.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={isActive ? "ui-tabs__btn is-active" : "ui-tabs__btn"}
            onClick={() => onChange(option.id)}
          >
            <span>{option.label}</span>
            {option.tag && <span className="ui-tabs__tag">{option.tag}</span>}
          </button>
        );
      })}
    </div>
  );
}
