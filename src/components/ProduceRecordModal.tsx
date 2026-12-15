import { NewRecord } from '../types';

interface Props {
  onClose: () => void;
  onSubmit: (record: NewRecord) => Promise<void>;
}

export default function ProduceRecordModal(_props: Props) {
  // TODO 4: modal with key, partition and JSON value fields.
  return null;
}
