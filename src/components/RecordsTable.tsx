import { TopicRecord } from '../types';
import DataTable, { Column } from './DataTable';

// TODO 3: define the columns (timestamp, partition, offset, key, value)
// and render them with <DataTable />. See the Column type in DataTable.tsx.
const columns: Column<TopicRecord>[] = [];

export default function RecordsTable({ records }: { records: TopicRecord[] }) {
  return <DataTable columns={columns} rows={records} getRowKey={(r) => r.id} emptyMessage="No records" />;
}
