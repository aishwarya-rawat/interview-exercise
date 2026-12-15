import RecordsTab from './components/RecordsTab';
import Tabs from './components/Tabs';

export default function App() {
  return (
    <main>
      <h1>orders-events</h1>
      <Tabs
        tabs={[
          { id: 'records', label: 'Records', content: <RecordsTab /> },
          {
            id: 'groups',
            label: 'Consumer groups',
            content: <p className="empty">Stretch goal: show each consumer group and its lag per partition.</p>,
          },
        ]}
      />
    </main>
  );
}
