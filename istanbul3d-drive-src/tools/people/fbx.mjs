// FBX okuyucu (node): three FBXLoader + en az tarayıcı taklidi
globalThis.window = globalThis; globalThis.self = globalThis;
globalThis.document = { createElementNS: () => ({ addEventListener() {}, removeEventListener() {}, style: {}, set src(v) {}, get src() { return ''; } }) };
const { FBXLoader } = await import('three/examples/jsm/loaders/FBXLoader.js');
import fs from 'node:fs';
const w = console.warn; 
export function loadFbx(f) { const b = fs.readFileSync(f); console.warn = () => {}; const g = new FBXLoader().parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.length), ''); console.warn = w; return g; }
