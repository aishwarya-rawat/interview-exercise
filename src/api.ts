// Fake backend. Treat it as a real API: you should not need to edit this file.
import { NewRecord, PARTITION_COUNT, TopicRecord } from './types';

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const nextOffset = Array<number>(PARTITION_COUNT).fill(0);

function makeRecord(input: NewRecord, date: Date): TopicRecord {
  const offset = nextOffset[input.partition]++;
  return { ...input, id: `${input.partition}-${offset}`, offset, timestamp: date.toISOString() };
}

// Small seeded generator so everyone sees the same data on every reload.
let seed = 42;
const random = () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};
const pick = <T,>(items: T[]): T => items[Math.floor(random() * items.length)];

const CUSTOMERS = ['alice', 'bob', 'carol', 'dave', 'erin', 'frank', 'grace', 'heidi'];
const PRODUCTS = ['keyboard', 'monitor', 'usb-hub', 'laptop-stand', 'webcam', 'headset', 'desk-mat'];
const CITIES = ['Paris', 'Berlin', 'Madrid', 'Lisbon', 'Amsterdam', 'Dublin', 'Rome'];

function makePayload(i: number): Record<string, unknown> {
  const orderId = 10_000 + Math.floor(i / 3);
  const customer = pick(CUSTOMERS);
  const base = { orderId, customer, eventId: `evt-${i.toString().padStart(5, '0')}` };
  const kind = pick(['created', 'created', 'paid', 'paid', 'shipped', 'delivered', 'cancelled', 'refunded']);
  switch (kind) {
    case 'created':
      return {
        ...base,
        type: 'order.created',
        items: Array.from({ length: 1 + Math.floor(random() * 3) }, () => ({
          sku: pick(PRODUCTS),
          qty: 1 + Math.floor(random() * 3),
          price: Math.round(random() * 20_000) / 100,
        })),
      };
    case 'paid':
      return { ...base, type: 'payment.captured', amount: Math.round(random() * 50_000) / 100, currency: 'EUR', method: pick(['card', 'paypal', 'sepa']) };
    case 'shipped':
      return { ...base, type: 'shipment.dispatched', carrier: pick(['DHL', 'UPS', 'Colissimo']), tracking: `TRK${Math.floor(random() * 1e9)}`, to: { city: pick(CITIES) } };
    case 'delivered':
      return { ...base, type: 'shipment.delivered', signedBy: pick(CUSTOMERS) };
    case 'cancelled':
      return { ...base, type: 'order.cancelled', reason: pick(['customer_request', 'out_of_stock', 'fraud_suspected']) };
    default:
      return { ...base, type: 'payment.refunded', amount: Math.round(random() * 20_000) / 100, currency: 'EUR' };
  }
}

const RECORD_COUNT = 200;

const records: TopicRecord[] = Array.from({ length: RECORD_COUNT }, (_, i) => {
  const payload = makePayload(i);
  // A few edge cases worth handling in the UI.
  if (i === 37) payload.note = 'x'.repeat(400); // very long value
  if (i === 91) payload.note = 'Ünïcödé, 日本語, emoji 🚀 and "quotes"';
  const customer = payload.customer as string;
  return makeRecord(
    {
      partition: i % PARTITION_COUNT,
      key: i % 9 === 0 ? null : `customer-${customer}`, // roughly 1 in 9 has no key
      value: JSON.stringify(payload),
    },
    new Date(Date.now() - (RECORD_COUNT - i) * 17_000 - Math.floor(random() * 5_000)),
  );
});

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
