import DataTable, { Column } from './DataTable';

interface ConfigEntry {
  id: string; // the config name, unique per topic
  value: string;
  defaultValue: string;
  source: string;
}

const configs: ConfigEntry[] = [
  { id: 'cleanup.policy', value: 'delete', defaultValue: 'delete', source: 'Default' },
  { id: 'retention.ms', value: '604800000', defaultValue: '604800000', source: 'Default' },
  { id: 'retention.bytes', value: '-1', defaultValue: '-1', source: 'Default' },
  { id: 'segment.bytes', value: '1073741824', defaultValue: '1073741824', source: 'Default' },
  { id: 'min.insync.replicas', value: '2', defaultValue: '1', source: 'Topic override' },
  { id: 'max.message.bytes', value: '2097152', defaultValue: '1048588', source: 'Topic override' },
  { id: 'compression.type', value: 'producer', defaultValue: 'producer', source: 'Default' },
  { id: 'message.timestamp.type', value: 'CreateTime', defaultValue: 'CreateTime', source: 'Default' },
];

const columns: Column<ConfigEntry>[] = [
  { key: 'name', header: 'Name', render: (c) => c.id },
  { key: 'value', header: 'Value', render: (c) => c.value },
  { key: 'default', header: 'Default', render: (c) => c.defaultValue },
  { key: 'source', header: 'Source', render: (c) => c.source },
];

export default function ConfigurationTab() {
  return <DataTable columns={columns} rows={configs} />;
}
