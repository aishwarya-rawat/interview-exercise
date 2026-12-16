import { useEffect, useMemo, useState } from 'react';
import { fetchRecords, produceRecord } from '../api';
import { NewRecord, TopicRecord } from '../types';
import { SortState, sortRows } from './DataTable';
import ProduceRecordModal from './ProduceRecordModal';
import RecordsTable, { recordColumns } from './RecordsTable';

const PAGE_SIZE = 20;

export default function RecordsTab() {
  const [records, setRecords] = useState<TopicRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SortState | null>({ columnId: 'timestamp', direction: 'desc' });
  const [page, setPage] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetchRecords()
      .then((data) => {
        if (!cancelled) setRecords(data);
      })
      .catch((e) => {
        if (!cancelled) setError(e instanceof Error ? e.message : 'Could not load records.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function handleProduce(input: NewRecord) {
    const created = await produceRecord(input);
    setRecords((current) => [created, ...current]);
    setQuery('');
    setSort({ columnId: 'timestamp', direction: 'desc' });
    setPage(0);
  }

  // Search, then sort, then paginate: the order matters.
  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const filtered = needle
      ? records.filter((r) => `${r.key ?? 'null'} ${r.value}`.toLowerCase().includes(needle))
      : records;
    return sortRows(filtered, recordColumns, sort);
  }, [records, query, sort]);

  const pageCount = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount - 1);
  const pageRows = visible.slice(currentPage * PAGE_SIZE, (currentPage + 1) * PAGE_SIZE);
  const from = visible.length === 0 ? 0 : currentPage * PAGE_SIZE + 1;
  const to = currentPage * PAGE_SIZE + pageRows.length;

  return (
    <>
      <div className="toolbar">
        <input
          type="search"
          placeholder="Search key or value"
          aria-label="Search key or value"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setPage(0);
          }}
        />
        <button type="button" className="btn primary" disabled={loading} onClick={() => setModalOpen(true)}>
          New record
        </button>
      </div>

      {loading ? (
        <p className="empty">Loading records…</p>
      ) : error ? (
        <p className="empty" role="alert">{error}</p>
      ) : visible.length === 0 ? (
        <p className="empty">No records match your search.</p>
      ) : (
        <>
          <RecordsTable
            records={pageRows}
            sort={sort}
            onSortChange={(next) => {
              setSort(next);
              setPage(0);
            }}
          />
          <div className="toolbar">
            <span>
              {from}-{to} of {visible.length}
            </span>
            <div className="actions">
              <button type="button" className="btn" disabled={currentPage === 0} onClick={() => setPage(currentPage - 1)}>
                Previous
              </button>
              <span>Page {currentPage + 1} of {pageCount}</span>
              <button
                type="button"
                className="btn"
                disabled={currentPage + 1 >= pageCount}
                onClick={() => setPage(currentPage + 1)}
              >
                Next
              </button>
            </div>
          </div>
        </>
      )}

      {modalOpen && <ProduceRecordModal onClose={() => setModalOpen(false)} onSubmit={handleProduce} />}
    </>
  );
}
