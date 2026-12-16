import { ReactNode, useState } from 'react';

export interface Tab {
  id: string;
  label: string;
  content: ReactNode;
}

export default function Tabs({ tabs }: { tabs: Tab[] }) {
  const [activeId, setActiveId] = useState(tabs[0].id);

  return (
    <>
      <div className="tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={tab.id === activeId ? 'active' : ''}
            onClick={() => setActiveId(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {/* Hidden, not removed, so a tab keeps its state when you switch away. */}
      {tabs.map((tab) => (
        <div key={tab.id} hidden={tab.id !== activeId}>
          {tab.content}
        </div>
      ))}
    </>
  );
}
