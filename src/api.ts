// Fake backend. Treat it as a real API: you should not need to edit this file.
import { NewRecord, PARTITION_COUNT, TopicRecord } from './types';

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const EVENTS = ['order.created', 'order.paid', 'order.shipped', 'order.cancelled'];
const nextOffset = Array<number>(PARTITION_COUNT).fill(0);

function makeRecord(input: NewRecord, date: Date): TopicRecord {
  const offset = nextOffset[input.partition]++;
  return { ...input, id: `${input.partition}-${offset}`, offset, timestamp: date.toISOString() };
}

const records: TopicRecord[] = Array.from({ length: 45 }, (_, i) =>
  makeRecord(
    {
      partition: i % PARTITION_COUNT,
      key: i % 4 === 0 ? null : `customer-${100 + (i % 7)}`,
      value: JSON.stringify({
        type: EVENTS[i % EVENTS.length],
        orderId: 5000 + i,
        amount: ((i * 37) % 500) + 0.99,
        currency: 'EUR',
      }),
    },
    new Date(Date.now() - (45 - i) * 41_000),
  ),
);

/** Returns records, newest first. */
export async function fetchRecords(): Promise<TopicRecord[]> {
  await sleep(600);
  return [...records].reverse();
}

/** Appends a record. Rejects when the key is "fail", so error handling can be tested. */
export async function produceRecord(input: NewRecord): Promise<TopicRecord> {
  await sleep(500);
  if (input.key === 'fail') throw new Error('Broker not available. Try again.');
  const record = makeRecord(input, new Date());
  records.push(record);
  return record;
}
