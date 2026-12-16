import { useEffect, useState } from 'react';
import { fetchRecords, produceRecord } from '../api';
import { TopicRecord } from '../types';
import DataTable, { Column } from './DataTable';
import NewRecordModal from './NewRecordModal';
import RecordDetailsModal from './RecordDetailsModal';

const PAGE_SIZE = 10;

const columns: Column<TopicRecord>[] = [
  { key: 'timestamp', header: 'Timestamp', sortable: true, render: (r) => new Date(r.timestamp).toLocaleString() },
  { key: 'partition', header: 'Partition', sortable: true, render: (r) => r.partition },
  { key: 'offset', header: 'Offset', sortable: true, render: (r) => r.offset },
  { key: 'key', header: 'Key', render: (r) => r.key ?? 'null' },
  { key: 'value', header: 'Value', render: (r) => r.value },
];

export default function RecordsTab() {
  const [records, setRecords] = useState<TopicRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [sortKey, setSortKey] = useState('timestamp');
  const [sortDesc, setSortDesc] = useState(true);
  const [page, setPage] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [selected, setSelected] = useState<TopicRecord | null>(null);

  useEffect(() => {
    fetchRecords().then((data) => {
      setRecords(data);
      setLoading(false);
    });
  }, []);

  function handleSort(key: string) {
    if (key === sortKey) {
      setSortDesc(!sortDesc);
    } else {
      setSortKey(key);
      setSortDesc(false);
    }
    setPage(0);
  }

  async function handleCreate(input: { partition: number; key: string | null; value: string }) {
    const created = await produceRecord(input);
    setRecords([created, ...records]);
    setShowModal(false);
  }

  // 1. search  2. sort  3. pick the current page
  const filtered = records.filter((r) => `${r.key} ${r.value}`.toLowerCase().includes(search.toLowerCase()));

  const sorted = [...filtered].sort((a, b) => {
    const x = a[sortKey as keyof TopicRecord] ?? '';
    const y = b[sortKey as keyof TopicRecord] ?? '';
    const result = x < y ? -1 : x > y ? 1 : 0;
    return sortDesc ? -result : result;
  });

  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const pageRows = sorted.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  if (loading) return <p>Loading...</p>;

  return (
    <>
      <div className="toolbar">
        <input
          placeholder="Search key or value"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(0);
          }}
        />
        <button className="primary" onClick={() => setShowModal(true)}>New record</button>
      </div>

      <DataTable
        columns={columns}
        rows={pageRows}
        sortKey={sortKey}
        sortDesc={sortDesc}
        onSort={handleSort}
        onRowClick={setSelected}
      />

      <div className="toolbar">
        <span>{sorted.length} records</span>
        <div className="actions">
          <button disabled={page === 0} onClick={() => setPage(page - 1)}>Previous</button>
          <span>Page {page + 1} of {totalPages}</span>
          <button disabled={page + 1 >= totalPages} onClick={() => setPage(page + 1)}>Next</button>
        </div>
      </div>

      {selected && <RecordDetailsModal record={selected} onClose={() => setSelected(null)} />}
      {showModal && <NewRecordModal onClose={() => setShowModal(false)} onSubmit={handleCreate} />}
    </>
  );
}
