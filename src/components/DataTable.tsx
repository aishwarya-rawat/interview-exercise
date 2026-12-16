import { ReactNode } from 'react';

export interface Column<T> {
  key: string;
  header: string;
  render: (row: T) => ReactNode;
  sortable?: boolean;
}

interface Props<T> {
  columns: Column<T>[];
  rows: T[];
  sortKey?: string;
  sortDesc?: boolean;
  onSort?: (key: string) => void;
  onRowClick?: (row: T) => void;
}

export default function DataTable<T extends { id: string }>({ columns, rows, sortKey, sortDesc, onSort, onRowClick }: Props<T>) {
  return (
    <table>
      <thead>
        <tr>
          {columns.map((col) => (
            <th
              key={col.key}
              className={col.sortable ? 'sortable' : ''}
              onClick={col.sortable ? () => onSort?.(col.key) : undefined}
            >
              {col.header}
              {sortKey === col.key && (sortDesc ? ' ▼' : ' ▲')}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.id} className={onRowClick ? 'clickable' : ''} onClick={() => onRowClick?.(row)}>
            {columns.map((col) => (
              <td key={col.key}>{col.render(row)}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
