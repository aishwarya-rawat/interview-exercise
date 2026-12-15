export interface TopicRecord {
  id: string;
  timestamp: string; // ISO 8601
  partition: number;
  offset: number;
  key: string | null;
  value: string; // raw JSON string
}

export interface NewRecord {
  partition: number;
  key: string | null;
  value: string;
}

export const PARTITION_COUNT = 3;
