import { ReactNode } from 'react';

export interface Column<T> {
  /** Unique id for the column, also used as the React key. */
  id: string;
  header: ReactNode;
  /** Renders the cell content for one row. */
  cell: (row: T) => ReactNode;
  /** Fixed width in px. Columns without a width share the remaining space. */
  width?: number;
  /** Use a monospace font, handy for keys and JSON. */
  mono?: boolean;
  /** Text shown as a native tooltip when the cell is truncated. */
  title?: (row: T) => string;
}

interface Props<T> {
  columns: Column<T>[];
  rows: T[];
  getRowKey: (row: T) => string;
  emptyMessage?: ReactNode;
}

export default function DataTable<T>({ columns, rows, getRowKey, emptyMessage = 'No data' }: Props<T>) {
  if (rows.length === 0) return <p className="empty">{emptyMessage}</p>;

  return (
    <table>
      <colgroup>
        {columns.map((col) => (
          <col key={col.id} style={col.width ? { width: col.width } : undefined} />
        ))}
      </colgroup>
      <thead>
        <tr>
          {columns.map((col) => (
            <th key={col.id}>{col.header}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={getRowKey(row)}>
            {columns.map((col) => (
              <td key={col.id} className={col.mono ? 'mono' : undefined} title={col.title?.(row)}>
                {col.cell(row)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
