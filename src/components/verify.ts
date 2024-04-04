import { Crypto } from '@peculiar/webcrypto';
import * as cbor from 'cbor';
// You might need to install additional TypeScript definitions for Web Crypto API
// and any other libraries you decide to use for handling ASN.1 parsing, etc.

export async function verifyAttestationDoc(attestationDocBase64: string, pcrs: string[], rootCertPem: string): Promise<void> {
  // Decode the base64 attestation document to an ArrayBuffer
  const attestationDoc = base64Decode(attestationDocBase64)

  const attestationData = cbor.decode(new Uint8Array(attestationDoc))
  const doc = attestationData[2]
  const docObject = cbor.decode(new Uint8Array(doc))

  const documentPcrsArr = docObject.pcrs
  console.log("documentPcrsArr")
  console.log(documentPcrsArr)
  documentPcrsArr.forEach((v: any, i: number) => {
    console.log(i)
  })
  // const attestationDoc = base64ToArrayBuffer(attestationDocBase64);

  // Use a library or the Web Crypto API directly to parse and handle the CBOR and cryptographic operations
  // This is a placeholder for the actual parsing and verification logic
  // You'll need to replace it with actual calls to the Web Crypto API or other libraries you choose to use
  console.log('Implement attestation document parsing and verification logic here');
}

function base64Decode(attestationDocB64: string): Uint8Array {
  // Decode from base64
  const decodedString = atob(attestationDocB64);

  // Convert decoded string to byte array
  const byteArray = new Uint8Array(decodedString.length);
  for (let i = 0; i < decodedString.length; i++) {
    byteArray[i] = decodedString.charCodeAt(i);
  }

  return byteArray;
}

function base64ToArrayBuffer(base64: string): ArrayBuffer {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes.buffer;
}

async function encryptWithPublicKey(attestationDocBase64: string, plaintext: string): Promise<string> {
  // Decode the base64 attestation document to get the public key
  // Then use the Web Crypto API to perform the encryption
  // This is a simplified example and you'll need to adapt it based on the actual structure of your attestation document

  // const publicKey = await window.crypto.subtle.importKey(
  const publicKey = await crypto.subtle.importKey(
    "spki", // Assuming the public key is in SubjectPublicKeyInfo format
    base64ToArrayBuffer(attestationDocBase64), // This should be the actual public key extracted from the attestation document
    {
      name: "RSA-OAEP",
      hash: {name: "SHA-256"}, // This should match the hash algorithm used in the OAEP padding
    },
    false, // Whether the key is extractable
    ["encrypt"] // Use the key for encryption
  );

  // const encrypted = await window.crypto.subtle.encrypt(
  const encrypted = await crypto.subtle.encrypt(
    {
      name: "RSA-OAEP",
    },
    publicKey,
    new TextEncoder().encode(plaintext)
  );

  return arrayBufferToBase64(encrypted);
}

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  let binary = '';
  const bytes = new Uint8Array(buffer);
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  // return window.btoa(binary);
  return btoa(binary);
}
