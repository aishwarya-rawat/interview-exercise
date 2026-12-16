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
  /** Makes the column sortable. Return the value to compare; null sorts last. */
  sortValue?: (row: T) => string | number | null;
}

export type SortDirection = 'asc' | 'desc';
export interface SortState {
  columnId: string;
  direction: SortDirection;
}

/** Returns a sorted copy of rows. Nulls always go last, whatever the direction. */
export function sortRows<T>(rows: T[], columns: Column<T>[], sort: SortState | null): T[] {
  const column = columns.find((c) => c.id === sort?.columnId);
  if (!sort || !column?.sortValue) return rows;
  const get = column.sortValue;
  const factor = sort.direction === 'asc' ? 1 : -1;
  return [...rows].sort((a, b) => {
    const x = get(a);
    const y = get(b);
    if (x === null && y === null) return 0;
    if (x === null) return 1;
    if (y === null) return -1;
    if (typeof x === 'number' && typeof y === 'number') return (x - y) * factor;
    return String(x).localeCompare(String(y)) * factor;
  });
}

interface Props<T> {
  columns: Column<T>[];
  rows: T[];
  getRowKey: (row: T) => string;
  emptyMessage?: ReactNode;
  /** Controlled sorting: the parent owns the state and sorts the rows (see sortRows). */
  sort?: SortState | null;
  onSortChange?: (sort: SortState) => void;
}

export default function DataTable<T>({
  columns,
  rows,
  getRowKey,
  emptyMessage = 'No data',
  sort = null,
  onSortChange,
}: Props<T>) {
  if (rows.length === 0) return <p className="empty">{emptyMessage}</p>;

  function toggleSort(column: Column<T>) {
    const direction: SortDirection = sort?.columnId === column.id && sort.direction === 'asc' ? 'desc' : 'asc';
    onSortChange?.({ columnId: column.id, direction });
  }

  return (
    <table>
      <colgroup>
        {columns.map((col) => (
          <col key={col.id} style={col.width ? { width: col.width } : undefined} />
        ))}
      </colgroup>
      <thead>
        <tr>
          {columns.map((col) => {
            const active = sort?.columnId === col.id;
            const sortable = Boolean(col.sortValue && onSortChange);
            return (
              <th
                key={col.id}
                aria-sort={active ? (sort!.direction === 'asc' ? 'ascending' : 'descending') : sortable ? 'none' : undefined}
              >
                {sortable ? (
                  <button type="button" className="sort-btn" onClick={() => toggleSort(col)}>
                    {col.header}
                    <span aria-hidden="true" className="sort-icon">
                      {active ? (sort!.direction === 'asc' ? '▲' : '▼') : '↕'}
                    </span>
                  </button>
                ) : (
                  col.header
                )}
              </th>
            );
          })}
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
