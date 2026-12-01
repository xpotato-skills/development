import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const spec=JSON.parse(readFileSync(new URL('./media-fixtures.json',import.meta.url),'utf8'));
const validate=(s)=>{let failures=[];for(const f of s.fixtures){if(!f.question||!f.staticFallback||f.sharedAnchors.length<2||f.frames.length<2)failures.push(f.id+":structure");if(f.frames.some(v=>!v.name||!v.change))failures.push(f.id+":scene");if(f.medium==="site-motion"&&(f.motion.autoplay||f.motion.loop||!f.motion.pauseControl||f.motion.reducedMotion!=="poster"))failures.push(f.id+":motion");if(f.medium==="site-motion"&&f.frames.some(v=>!Number.isFinite(v.holdMs)||v.holdMs<=0))failures.push(f.id+":hold");}return failures;};
assert.deepEqual(validate(spec),[]);
for(const [key,val] of [['autoplay',true],['loop',true],['pauseControl',false],['reducedMotion','animation']]){const x=structuredClone(spec);x.fixtures[0].motion[key]=val;assert.equal(validate(x).length,1);}
const x=structuredClone(spec);x.fixtures[1].staticFallback='';assert.equal(validate(x).length,1);
console.log('2 valid fixtures and 5 rejecting mutation cases passed');
