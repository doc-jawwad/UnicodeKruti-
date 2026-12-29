/** Unicode code-point alignment against the best reference prefix, not raw key counts. */
export const MAX_PASSAGE = 5000;
export const normalize = (s: string) => s.replace(/\r\n?/g, '\n').normalize('NFC');
export type Edit = { kind: 'match' | 'substitution' | 'insertion' | 'omission'; expected: string; actual: string };
export function align(reference: string, typed: string, details = false) {
  const a = Array.from(normalize(reference)), b = Array.from(normalize(typed));
  if (a.length > MAX_PASSAGE || b.length > MAX_PASSAGE) throw new Error('Passage exceeds the supported length.');
  const n = a.length, m = b.length, width = n+1;
  let prev = new Uint16Array(width), curr = new Uint16Array(width);
  let pm = new Uint16Array(width), cm = new Uint16Array(width);
  const trail = details ? new Uint8Array((m+1)*width) : null;
  for (let j=0;j<=n;j++) {prev[j]=j; if(trail) trail[j]=2;}
  for (let i=1;i<=m;i++) {
    curr[0]=i;cm[0]=0;if(trail) trail[i*width]=1;
    for (let j=1;j<=n;j++) {
      const same = a[j-1]===b[i-1];
      let cost=prev[j-1]+(same?0:1), matches=pm[j-1]+(same?1:0), direction=0;
      const ins=prev[j]+1, del=curr[j-1]+1;
      if(ins<cost || (ins===cost && pm[j]>matches)){cost=ins;matches=pm[j];direction=1;}
      if(del<cost || (del===cost && cm[j-1]>matches)){cost=del;matches=cm[j-1];direction=2;}
      curr[j]=cost;cm[j]=matches;if(trail)trail[i*width+j]=direction;
    }
    [curr,prev]=[prev,curr];[cm,pm]=[pm,cm];
  }
  let end=0;
  for(let j=1;j<=n;j++) if(prev[j]<prev[end] || (prev[j]===prev[end] && pm[j]>pm[end]))end=j;
  const edits: Edit[]=[];
  if(trail) {
    let i=m,j=end;
    while(i||j) {
      const d=trail[i*width+j];
      if(i&&j&&d===0){const expected=a[--j],actual=b[--i];edits.push({kind:expected===actual?'match':'substitution',expected,actual});}
      else if(i&&(d===1||!j)){edits.push({kind:'insertion',actual:b[--i],expected:''});}
      else {edits.push({kind:'omission',actual:'',expected:a[--j]});}
    }
    edits.reverse();
  }
  return {accepted:m, matched:pm[end], errors:prev[end], referenceConsumed:end, edits};
}
export function scores(accepted: number, matched: number, seconds: number, keydowns: number | null) {
  const minutes = seconds/60;
  return {gross:minutes>0?accepted/5/minutes:0, net:minutes>0?matched/5/minutes:0,
    accuracy:accepted?matched/accepted*100:null, kdph:minutes>0&&keydowns!==null?keydowns*60/minutes:null};
}
export function completedLegacyPrefix(raw: string): string {
  // Wait for a word delimiter: an unfinished short-i, half form or trailing reph may reshape a word.
  const end=Math.max(raw.lastIndexOf(' '),raw.lastIndexOf('\n'),raw.lastIndexOf('\t'));
  return end<0?'':raw.slice(0,end+1);
}
