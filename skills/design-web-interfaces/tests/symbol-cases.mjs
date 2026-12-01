import {auditUiSymbols} from './ui-symbols.mjs';
export function verifySymbols(doc) {
  const f=doc.createElement('section');
  doc.body.append(f);
  // User-provided/non-chrome content intentionally contains emoji and is never included in findings.
  const markup='<button data-qa-copy>結果をコピー <svg data-qa-icon="decorative" aria-hidden="true" viewBox="0 0 24 24"></svg></button>'+
   '<button data-qa-action="icon" aria-label="元に戻す"><svg aria-hidden="true" data-qa-icon="decorative"></svg></button>'+
   '<span id="caption-hidden" hidden>画面を閉じる</span><button data-qa-action="icon" aria-labelledby="caption-hidden"><svg aria-hidden="true" data-qa-icon="decorative"></svg></button>'+
   '<svg data-qa-icon="informative" role="img"><title>角度差の図</title></svg>'+
   '<div data-qa-copy>Δp = 45 kPa → 120 kPa<span data-qa-content>\u{1f680}private-user-content</span><input value="\u{1f680}"></div>'+
   '<div data-qa-content><button data-qa-copy>\u{1f680}</button></div><textarea data-qa-copy>\u{1f680}</textarea>';
  const cases=[
   ['emoji-in-ui-copy',()=>f.querySelector('[data-qa-copy]').append(' \u{1f680}')],
   ['emoji-in-control-name',()=>f.querySelector('[data-qa-copy]').setAttribute('aria-label','\u{1f680} コピー')],
   ['decorative-svg-not-hidden',()=>f.querySelector('[data-qa-icon=decorative]').removeAttribute('aria-hidden')],
   ['figure-name-missing',()=>f.querySelector('[data-qa-icon=informative] title').remove()],
   ['figure-role-missing',()=>f.querySelector('[data-qa-icon=informative]').removeAttribute('role')],
   ['figure-hidden',()=>f.querySelector('[data-qa-icon=informative]').setAttribute('aria-hidden','true')],
   ['icon-action-name-missing',()=>{const b=f.querySelector('[data-qa-action]');b.removeAttribute('aria-label');b.setAttribute('title','元に戻す')}],
   ['icon-action-name-missing',()=>{const b=f.querySelector('[aria-labelledby]');b.setAttribute('aria-labelledby','absent')}],
  ];
  try {
    f.innerHTML=markup;
    const clean=auditUiSymbols(f);
    if(!clean.ok || clean.targets!==8)throw Error('Unexpected clean symbol result: '+JSON.stringify(clean));
    for(const [expect,change] of cases) {
      f.innerHTML=markup;change();
      const result=auditUiSymbols(f);
      if(result.ok||result.findings.length!==1||result.findings[0].code!==expect)throw Error('Missed symbol defect '+expect+': '+JSON.stringify(result));
      if(result.findings.some(o=>Object.keys(o).some(k=>!['index','code'].includes(k))))throw Error('Unexpected raw detail');
    }
  }finally{f.remove()}
}
