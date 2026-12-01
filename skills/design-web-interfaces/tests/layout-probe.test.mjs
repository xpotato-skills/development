import test from 'node:test';
import assert from 'node:assert/strict';
import {captureFrame,compareFrames} from '../scripts/layout-probe.mjs';
const cell=(id='cell',x=15)=>({id,x,y:10,width:36,height:36});
const frame=(anchors=[cell()],changes={})=>({width:320,height:640,scrollX:0,scrollY:0,scrollWidth:320,anchors,...changes});
const codes = r=>r.findings.map(x=>x.code);

test('stable geometry and rounding tolerance',()=>{
  assert.equal(compareFrames(frame(),frame([cell('cell',16)])).ok,true);
  const r=compareFrames(frame(),frame([cell('cell',16.01)]));
  assert.deepEqual(codes(r),['anchor-shift']);assert.ok(r.findings[0].deltas.x>1);
});
test('resize, disappearance and newly added anchor are different defects',()=>{
  const r=compareFrames(frame([cell(),cell('next')]),frame([{...cell(),width:50},cell('other')]));
  assert.deepEqual(codes(r),['anchor-shift','missing-anchor','unexpected-anchor']);
  assert.deepEqual(r.findings[0].deltas,{width:14});
});
test('page overflow even when anchors are stable',()=>{
  assert.deepEqual(codes(compareFrames(frame(),frame(undefined,{scrollWidth:337}))),['page-overflow']);
});
test('viewport, scroll and invalid input do not count as a comparison',()=>{
  for(const change of [{width:321},{height:650},{scrollX:12},{scrollY:12}]) {
    const r=compareFrames(frame(),frame(undefined,change));assert.equal(r.comparable,false);assert.ok(codes(r).includes('context-changed'));
  }
  for(const x of [null,{},frame(undefined,{width:NaN})])assert.equal(compareFrames(x,frame()).comparable,false);
  assert.throws(()=>compareFrames(frame(),frame(),-1),RangeError);
});
test('empty selection, duplicate IDs and collapsed targets cannot silently pass',()=>{
  for(const [items,code] of [[[],'no-anchors'],[[cell('')],'empty-id'],[[cell(),cell()],'duplicate-id'],[[{...cell(),width:0}],'unmeasurable']]) {
    const r=compareFrames(frame(items),frame(items));assert.equal(r.ok,false);assert.ok(codes(r).includes(code));
  }
});
test('captureFrame does not collect document text, values or DOM objects',()=>{
  const doc={documentElement:{clientWidth:320,clientHeight:640,scrollWidth:320},body:{scrollWidth:325},defaultView:{scrollX:0,scrollY:4},
    querySelectorAll:()=>[{getAttribute:()=> 'total',getBoundingClientRect:()=>({x:5,y:6,width:7,height:8}),get textContent(){throw Error('private');},get value(){throw Error('private');}}]};
  assert.deepEqual(captureFrame(doc),{width:320,height:640,scrollWidth:325,scrollX:0,scrollY:4,anchors:[{id:'total',x:5,y:6,width:7,height:8}]});
});