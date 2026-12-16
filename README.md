# Coding exercise: topic records

Build a small page for browsing and producing records in a Kafka topic.
No Kafka knowledge or backend is needed: `src/api.ts` fakes both.

Suggested time: 60 minutes. `npm install && npm run dev`

## Tasks
1. **Tabs.** Already implemented in `src/components/Tabs.tsx`. Two tabs, "Records" and "Consumer groups". Switching tabs must not reload the records.
2. **Load data.** Use `fetchRecords()` (200 seeded records). Show a loading state.
3. **Table.** Use the generic `DataTable` in `src/components/DataTable.tsx` (already written, don't change its API) and define the columns in `RecordsTable.tsx`.
   Columns: timestamp (local time), partition, offset, key (`null` if missing) and value.
   Long values must not break the layout.
4. **New record.** A button opens a modal with key (optional), partition (0 to 2) and value (JSON).
   - Reject invalid JSON with a clear message.
   - Submit with `produceRecord()` and prevent double submits.
   - On success, close the modal and show the record at the top of the table.
   - On failure, keep the modal open and show the error. Use the key `fail` to test this.

## Stretch goals (any order)
- Search by key or value
- Pagination, 20 rows per page
- Keyboard accessibility for the tabs and modal
- Consumer groups tab with mock lag per partition

## What we care about
Clear component boundaries, correct state handling, TypeScript types and accessibility.
Visual polish matters less. Basic styles are in `src/styles.css`. No UI library is needed.
