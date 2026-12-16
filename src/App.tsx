import ConfigurationTab from './components/ConfigurationTab';
import RecordsTab from './components/RecordsTab';
import Tabs from './components/Tabs';

export default function App() {
  return (
    <main>
      <h1>orders-events</h1>
      <Tabs
        tabs={[
          { id: 'records', label: 'Records', content: <RecordsTab /> },
          { id: 'configuration', label: 'Configuration', content: <ConfigurationTab /> },
        ]}
      />
    </main>
  );
}
