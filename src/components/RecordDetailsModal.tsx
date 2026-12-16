import { TopicRecord } from '../types';

interface Props {
  record: TopicRecord;
  onClose: () => void;
}

export default function RecordDetailsModal({ record, onClose }: Props) {
  return (
    <div className="overlay" onClick={onClose}>
      {/* stopPropagation so clicking inside the modal doesn't close it */}
      <div className="modal details" onClick={(e) => e.stopPropagation()}>
        <h2>Record details</h2>

        <dl>
          <dt>Timestamp</dt>
          <dd>{new Date(record.timestamp).toLocaleString()}</dd>
          <dt>Partition</dt>
          <dd>{record.partition}</dd>
          <dt>Offset</dt>
          <dd>{record.offset}</dd>
          <dt>Key</dt>
          <dd>{record.key ?? 'null'}</dd>
        </dl>

        <pre>{JSON.stringify(JSON.parse(record.value), null, 2)}</pre>

        <div className="actions">
          <button onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}
