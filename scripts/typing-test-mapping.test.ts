import assert from 'node:assert/strict';
import {builtinPassages,validatePassage,decodeLegacy} from '../src/lib/typing-test/passages';
for(const p of builtinPassages()) assert.equal(decodeLegacy(p.encoded),p.text);
for(const [raw,want] of [['ueLrs Hkkjr','नमस्ते भारत'],['fd','कि'],['dz','क्र'],['/keZ','धर्म'],['D;k','क्या'],['vkt 25','आज 25'],['pk¡n','चाँद'],['v','अ'],['vk','आ'],['[k+','ख़'],['d\n[k','क\nख']]) assert.equal(decodeLegacy(raw),want.normalize('NFC'));
for(const s of ['"नमस्ते":','क्‍ष','क्‌ष','चौक','abc','']) assert.throws(()=>validatePassage(s,'unicode'));
console.log('20 mapping and passage assertions passed');
