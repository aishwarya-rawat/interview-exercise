import { TopicRecord } from './types';

const EVENTS = ['order.created', 'payment.captured', 'shipment.dispatched', 'order.cancelled'];
const CUSTOMERS = ['alice', 'bob', 'carol', 'dave'];

// 100 fake records, one every 30 seconds, spread over 3 partitions.
const records: TopicRecord[] = Array.from({ length: 100 }, (_, i) => ({
  id: String(i),
  timestamp: new Date(Date.now() - (100 - i) * 30_000).toISOString(),
  partition: i % 3,
  offset: Math.floor(i / 3),
  key: i % 5 === 0 ? null : `customer-${CUSTOMERS[i % 4]}`,
  value: JSON.stringify({ type: EVENTS[i % 4], orderId: 1000 + i, amount: (i * 7) % 200 }),
}));

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchRecords(): Promise<TopicRecord[]> {
  await wait(500);
  return [...records].reverse(); // newest first
}

export async function produceRecord(input: { partition: number; key: string | null; value: string }): Promise<TopicRecord> {
  await wait(300);
  const record: TopicRecord = {
    ...input,
    id: String(records.length),
    timestamp: new Date().toISOString(),
    offset: records.filter((r) => r.partition === input.partition).length,
  };
  records.push(record);
  return record;
}
