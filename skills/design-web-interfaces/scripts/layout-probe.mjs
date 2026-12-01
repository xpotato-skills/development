// Snapshot only geometry and author-assigned test IDs. Never read form values or text.
export function captureFrame(doc) {
  const root = doc.documentElement;
  const win = doc.defaultView;
  if (!root || !win) throw new TypeError('A rendered document is required.');
  const anchors = Array.from(doc.querySelectorAll('[data-qa-anchor]'), (el) => {
    const {x,y,width,height} = el.getBoundingClientRect();
    return { id: el.getAttribute('data-qa-anchor'), x,y,width,height };
  });
  return { width:root.clientWidth, height:root.clientHeight, scrollX:win.scrollX, scrollY:win.scrollY,
    scrollWidth:Math.max(root.scrollWidth,doc.body?.scrollWidth || 0), anchors };
}

const keys = ['x','y','width','height'];
const metrics = ['width','height','scrollX','scrollY','scrollWidth'];
const num = x => typeof x === 'number' && Number.isFinite(x);
export function compareFrames(before, after, tolerance=1) {
  if (!num(tolerance) || tolerance < 0) throw new RangeError('Invalid CSS-pixel tolerance');
  const findings = [];
  const issue = (code, fields={}) => findings.push({code, ...fields});
  function read(frame, phase) {
    const map=new Map();
    if (!frame || !metrics.every(k=>num(frame[k])) || frame.width<=0 || frame.height<=0 ||
        frame.scrollWidth<0 || !Array.isArray(frame.anchors)) {
      issue('invalid-frame',{phase}); return null;
    }
    if (!frame.anchors.length) issue('no-anchors',{phase});
    const excess=frame.scrollWidth-frame.width;
    if (excess>tolerance) issue('page-overflow',{phase, px:excess});
    for (const a of frame.anchors) {
      if (!a || typeof a.id!=='string' || !a.id.trim()) { issue('empty-id',{phase}); continue; }
      const id=a.id;
      if(map.has(id)) { issue('duplicate-id',{phase,id}); continue; }
      if (!keys.every(k=>num(a[k])) || a.width<=0 || a.height<=0) {
        issue('unmeasurable',{phase,id}); map.set(id,null); continue;
      }
      map.set(id,a);
    }
    return map;
  }
  const b=read(before,'before'), a=read(after,'after');
  if (!b || !a) return {ok:false, comparable:false, findings};
  if (['width','height','scrollX','scrollY'].some(k=>before[k]!==after[k])) {
    issue('context-changed');return {ok:false, comparable:false, findings};
  }
  for (const [id,old] of b) {
    if (!a.has(id)) { issue('missing-anchor',{id}); continue; }
    const item=a.get(id);
    if (!item || !old) continue;
    const deltas=Object.fromEntries(keys.map(k=>[k,item[k]-old[k]]).filter(([,n])=>Math.abs(n)>tolerance));
    if (Object.keys(deltas).length) issue('anchor-shift',{id,deltas});
  }
  for(const id of a.keys()) if(!b.has(id)) issue('unexpected-anchor',{id});
  return {ok:findings.length===0, comparable:true, findings};
}
