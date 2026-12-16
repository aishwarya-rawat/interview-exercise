import { FormEvent, useEffect, useRef, useState } from 'react';
import { NewRecord, PARTITION_COUNT } from '../types';

interface Props {
  onClose: () => void;
  onSubmit: (record: NewRecord) => Promise<void>;
}

function isJson(text: string) {
  try {
    JSON.parse(text);
    return true;
  } catch {
    return false;
  }
}

export default function ProduceRecordModal({ onClose, onSubmit }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [key, setKey] = useState('');
  const [partition, setPartition] = useState(0);
  const [value, setValue] = useState('{\n  "type": "order.created"\n}');
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  // showModal() gives focus trapping, Escape handling and a backdrop.
  useEffect(() => {
    const dialog = dialogRef.current!;
    if (!dialog.open) dialog.showModal();
  }, []);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!isJson(value)) return setError('Value must be valid JSON.');
    setError(null);
    setSaving(true);
    try {
      await onSubmit({ key: key.trim() || null, partition, value: JSON.stringify(JSON.parse(value)) });
      onClose();
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not produce the record.');
      setSaving(false);
    }
  }

  return (
    <dialog ref={dialogRef} onClose={onClose} aria-labelledby="produce-title">
      <form onSubmit={handleSubmit}>
        <h2 id="produce-title">New record</h2>
        <label>
          Key (optional)
          <input value={key} onChange={(e) => setKey(e.target.value)} />
        </label>
        <label>
          Partition
          <select value={partition} onChange={(e) => setPartition(Number(e.target.value))}>
            {Array.from({ length: PARTITION_COUNT }, (_, p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </label>
        <label>
          Value (JSON)
          <textarea rows={8} value={value} onChange={(e) => setValue(e.target.value)} />
        </label>
        {error && <p className="error" role="alert">{error}</p>}
        <div className="actions">
          <button type="button" className="btn" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn primary" disabled={saving}>
            {saving ? 'Producing…' : 'Produce'}
          </button>
        </div>
      </form>
    </dialog>
  );
}
