import { KrutiDevConverter } from '../converter/engine';
import { MAX_PASSAGE, normalize } from './scoring';
/** Preserve whitespace boundaries and avoid the converter's intentional across-word reph heuristic. */
export function decodeLegacy(raw:string):string {
  return normalize(raw.split(/(\s+)/u).map(word=>/^\s+$/u.test(word)?word:KrutiDevConverter.toUnicode(word)).join(''));
}
export function encodeReference(unicode:string):string {
  return normalize(unicode).split(/(\s+)/u).map(word=>/^\s+$/u.test(word)?word:KrutiDevConverter.toKrutiDev(word)).join('');
}
export function validatePassage(input:string, format:'unicode'|'legacy') {
  const text=normalize(format==='legacy'?decodeLegacy(input):input).trim();
  if(!text || !/[\u0900-\u097f]/u.test(text)) throw Error('Enter a Hindi passage.');
  if(Array.from(text).length>MAX_PASSAGE) throw Error('Use at most 5,000 Unicode characters.');
  if(!/^[\u0900-\u097f\s0-9.,?!;\-‘’“”/]+$/u.test(text)) throw Error('This passage contains unsupported characters or punctuation.');
  const encoded=encodeReference(text);
  if(/[$%]/u.test(encoded) || decodeLegacy(encoded)!==text) throw Error('Some characters do not round-trip reliably in the verified mapping. Edit the passage and try again.');
  const special=Array.from(new Set(Array.from(encoded).filter(c=>c.codePointAt(0)!>127)));
  return {text,encoded,special};
}
const passages = [
  {id:'basic',name:'Beginner · everyday Hindi',text:'नमस्ते भारत। आज हम हिंदी लिखते हैं। समय पर काम करना अच्छा है। बच्चे विद्यालय में जाते हैं। सुबह की हवा मन को शांति देती है। हर दिन कुछ नया सीखना चाहिए। अपना काम ध्यान से करें। मिलकर काम करने से समय बचता है।'},
  {id:'matras',name:'Intermediate · matras and conjuncts',text:'किसान खेत में अनाज उगाते हैं। बच्चे विद्यालय में पढ़ते हैं। कृपया ध्यान दें। वर्षा के बाद पेड़ हरे हैं। धर्म और कर्म का महत्व है। मित्रों के साथ चर्चा करें। अपने लक्ष्य के लिए निरंतर अभ्यास करें। चाँद निकल आया।'},
  {id:'numbers',name:'Numbers and punctuation',text:'आज 25 बच्चे आए, कल 30 आए। क्या आप तैयार हैं? सुबह 8 बजे कक्षा शुरू हुई। 12 छात्रों ने अपना काम पूरा किया। अगले दिन 15 छात्र आए। सभी ने मिलकर काम किया।'},
] as const;
export function builtinPassages(){
  return passages.map(p=>({...p,...validatePassage(p.text,'unicode')}));
}
export type Passage=ReturnType<typeof validatePassage>;
