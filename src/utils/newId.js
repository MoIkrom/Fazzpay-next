// A random id (UUID). crypto.randomUUID can't be used: it is missing on plain http addresses, such as this site opened
// from a phone in the same network while developing.
export default function newId() {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  // These bits say that it is a random UUID
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  return hex.replace(/^(.{8})(.{4})(.{4})(.{4})/, "$1-$2-$3-$4-");
}
