// Photos are Blobs on the screen, but the database stores their raw bytes:
//   { type: 'image/jpeg', data: ArrayBuffer }
// On iPhones, a Blob that was read from IndexedDB sometimes cannot be shown or saved
// again. Plain bytes do not have this problem. Only the db folder uses these functions,
// so the rest of the app never has to know about it.

// Blob -> bytes. Reading a Blob takes time, so call this BEFORE starting a database
// transaction: IndexedDB ends a transaction that has to wait for something else.
export async function photoToRecord(photo) {
  if (!photo) return null;
  if (!(photo instanceof Blob)) return photo; // already bytes

  const data = await photo.arrayBuffer();
  if (data.byteLength === 0) throw new Error('A photo could not be read. Remove it and add it again.');
  return { type: photo.type || 'image/jpeg', data };
}

// Bytes -> Blob
export function recordToPhoto(record) {
  if (!record) return null;
  if (record instanceof Blob) return record; // saved by an older version
  return new Blob([record.data], { type: record.type });
}
