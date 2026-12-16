export interface TopicRecord {
  id: string;
  timestamp: string; // ISO date string
  partition: number;
  offset: number;
  key: string | null;
  value: string;
}
