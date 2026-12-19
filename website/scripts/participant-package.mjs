import { randomBytes, webcrypto } from "node:crypto";
const { subtle } = webcrypto;
const iterations = 600000;
async function keyFor(code, salt) {
  if (!code?.trim()) throw Error("A session code is required.");
  const key = await subtle.importKey("raw", Buffer.from(code.trim()), "PBKDF2", false, ["deriveKey"]);
  return subtle.deriveKey({name:"PBKDF2", salt, iterations, hash:"SHA-256"}, key,
    {name:"AES-GCM", length:256}, false, ["encrypt","decrypt"]);
}
// Version 1: tag, 16-byte salt, 12-byte IV, authenticated JSON including embedded images.
export async function seal(slug, material, code) {
  const salt = randomBytes(16), iv = randomBytes(12);
  const bytes = await subtle.encrypt({name:"AES-GCM", iv, additionalData:Buffer.from(slug)},
    await keyFor(code,salt), Buffer.from(JSON.stringify(material)));
  return Buffer.concat([Buffer.from("AIP1"),salt,iv,Buffer.from(bytes)]);
}
export async function openPackage(slug, bytes, code) {
  if (bytes.subarray(0,4).toString() !== "AIP1") throw Error("Invalid session package.");
  const data = await subtle.decrypt({name:"AES-GCM",iv:bytes.subarray(20,32),additionalData:Buffer.from(slug)},
    await keyFor(code,bytes.subarray(4,20)),bytes.subarray(32));
  return JSON.parse(Buffer.from(data).toString());
}
