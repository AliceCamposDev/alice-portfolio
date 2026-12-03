import "./kit.css";

export interface ComparisonRow {
  feature: string;
  values: string[];
}

export interface ComparisonTableProps {
  columns: string[];
  rows: ComparisonRow[];
  highlightColumnIndex?: number;
}

export function ComparisonTable({
  columns,
  rows,
  highlightColumnIndex = 0,
}: ComparisonTableProps) {
  return (
    <div className="ui-table-wrap">
      <table className="ui-table">
        <thead>
          <tr>
            <th>Recurso</th>
            {columns.map((column, index) => (
              <th
                key={column}
                className={
                  index === highlightColumnIndex ? "is-highlight" : undefined
                }
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.feature}>
              <td>{row.feature}</td>
              {row.values.map((cell, index) => (
                <td
                  key={`${row.feature}-${index}`}
                  className={
                    index === highlightColumnIndex ? "is-highlight" : undefined
                  }
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
