import { TopicRecord } from '../types';

export default function RecordsTable({ records }: { records: TopicRecord[] }) {
  // TODO 3: show timestamp, partition, offset, key and value.
  return <p className="empty">Table goes here ({records.length} records)</p>;
}
