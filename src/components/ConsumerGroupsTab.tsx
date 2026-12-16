import DataTable, { Column } from './DataTable';

interface ConsumerGroup {
  id: string;
  state: 'Stable' | 'Rebalancing' | 'Empty';
  members: number;
  lagByPartition: [number, number, number];
}

const GROUPS: ConsumerGroup[] = [
  { id: 'billing-service', state: 'Stable', members: 3, lagByPartition: [0, 2, 1] },
  { id: 'shipping-service', state: 'Stable', members: 2, lagByPartition: [14, 9, 22] },
  { id: 'analytics-etl', state: 'Rebalancing', members: 4, lagByPartition: [1250, 980, 1410] },
  { id: 'email-notifier', state: 'Empty', members: 0, lagByPartition: [310, 305, 298] },
];

const totalLag = (g: ConsumerGroup) => g.lagByPartition.reduce((sum, lag) => sum + lag, 0);

const columns: Column<ConsumerGroup>[] = [
  { id: 'id', header: 'Group', mono: true, cell: (g) => g.id },
  { id: 'state', header: 'State', width: 130, cell: (g) => g.state },
  { id: 'members', header: 'Members', width: 100, cell: (g) => g.members },
  ...[0, 1, 2].map((p) => ({
    id: `p${p}`,
    header: `Lag P${p}`,
    width: 100,
    cell: (g: ConsumerGroup) => g.lagByPartition[p].toLocaleString(),
  })),
  { id: 'total', header: 'Total lag', width: 110, cell: (g) => totalLag(g).toLocaleString() },
];

export default function ConsumerGroupsTab() {
  return (
    <div style={{ marginTop: 16 }}>
      <DataTable columns={columns} rows={GROUPS} getRowKey={(g) => g.id} />
    </div>
  );
}
