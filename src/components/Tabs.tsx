import { ReactNode } from 'react';

export interface Tab {
  id: string;
  label: string;
  content: ReactNode;
}

export default function Tabs({ tabs }: { tabs: Tab[] }) {
  // TODO 1: render the tab buttons and show the active tab's content.
  return <p className="empty">Tabs go here ({tabs.length} tabs)</p>;
}
