import DataTable, { Column } from './DataTable';

interface ConsumerGroup {
  id: string;
  state: string;
  members: number;
  lag: number;
}

const groups: ConsumerGroup[] = [
  { id: 'billing-service', state: 'Stable', members: 3, lag: 3 },
  { id: 'shipping-service', state: 'Stable', members: 2, lag: 45 },
  { id: 'analytics-etl', state: 'Rebalancing', members: 4, lag: 3640 },
  { id: 'email-notifier', state: 'Empty', members: 0, lag: 913 },
];

const columns: Column<ConsumerGroup>[] = [
  { key: 'id', header: 'Group', render: (g) => g.id },
  { key: 'state', header: 'State', render: (g) => g.state },
  { key: 'members', header: 'Members', render: (g) => g.members },
  { key: 'lag', header: 'Lag', render: (g) => g.lag },
];

export default function ConsumerGroupsTab() {
  return <DataTable columns={columns} rows={groups} />;
}
