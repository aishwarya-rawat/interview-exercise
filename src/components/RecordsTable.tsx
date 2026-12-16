import { TopicRecord } from '../types';
import DataTable, { Column, SortState } from './DataTable';

export const recordColumns: Column<TopicRecord>[] = [
  {
    id: 'timestamp',
    header: 'Timestamp (local)',
    width: 230,
    cell: (r) => new Date(r.timestamp).toLocaleString(),
    sortValue: (r) => Date.parse(r.timestamp),
  },
  { id: 'partition', header: 'Partition', width: 110, cell: (r) => r.partition, sortValue: (r) => r.partition },
  { id: 'offset', header: 'Offset', width: 90, cell: (r) => r.offset, sortValue: (r) => r.offset },
  { id: 'key', header: 'Key', width: 170, mono: true, cell: (r) => r.key ?? 'null', sortValue: (r) => r.key },
  { id: 'value', header: 'Value', mono: true, cell: (r) => r.value, title: (r) => r.value, sortValue: (r) => r.value },
];

interface Props {
  records: TopicRecord[];
  sort: SortState | null;
  onSortChange: (sort: SortState) => void;
}

export default function RecordsTable({ records, sort, onSortChange }: Props) {
  return (
    <DataTable
      columns={recordColumns}
      rows={records}
      getRowKey={(r) => r.id}
      emptyMessage="No records"
      sort={sort}
      onSortChange={onSortChange}
    />
  );
}
