import test from 'node:test';
import assert from 'node:assert/strict';
import {hasUiEmoji,auditUiSymbols} from '../scripts/ui-symbols.mjs';
test('numerals and engineering glyphs are not decorative emoji',()=>{
 for(const s of ['0 1 2 3456789','12 N → 14 N','Δp = 45 kPa','A×B','© 2026','\u2600\ufe0e']) assert.equal(hasUiEmoji(s),false,s);
});
test('default emoji, flags, keycaps and explicit emoji presentation detected',()=>{
 for(const s of ['\u{1f680}','\u{1f1ef}\u{1f1f5}','7\ufe0f\u20e3','\u2764\ufe0f','\u{1f469}\u200d\u{1f4bb}']) assert.equal(hasUiEmoji(s),true,s);
});
test('an unmarked page is unassessed, not a successful audit',()=>{
 assert.deepEqual(auditUiSymbols({querySelectorAll:()=>[]}),{targets:0,ok:false,findings:[]});
});