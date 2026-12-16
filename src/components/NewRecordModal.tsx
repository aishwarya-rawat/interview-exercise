import { useState } from 'react';

interface Props {
  onClose: () => void;
  onSubmit: (record: { partition: number; key: string | null; value: string }) => void;
}

export default function NewRecordModal({ onClose, onSubmit }: Props) {
  const [key, setKey] = useState('');
  const [partition, setPartition] = useState(0);
  const [value, setValue] = useState('{"type": "order.created"}');
  const [error, setError] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      JSON.parse(value);
    } catch {
      setError('Value must be valid JSON');
      return;
    }
    onSubmit({ key: key || null, partition, value });
  }

  return (
    <div className="overlay">
      <form className="modal" onSubmit={handleSubmit}>
        <h2>New record</h2>

        <label>
          Key (optional)
          <input value={key} onChange={(e) => setKey(e.target.value)} />
        </label>

        <label>
          Partition
          <select value={partition} onChange={(e) => setPartition(Number(e.target.value))}>
            <option value={0}>0</option>
            <option value={1}>1</option>
            <option value={2}>2</option>
          </select>
        </label>

        <label>
          Value (JSON)
          <textarea rows={5} value={value} onChange={(e) => setValue(e.target.value)} />
        </label>

        {error && <p className="error">{error}</p>}

        <div className="actions">
          <button type="button" onClick={onClose}>Cancel</button>
          <button type="submit" className="primary">Produce</button>
        </div>
      </form>
    </div>
  );
}
