// Review only explicitly marked, author-controlled UI. Never harvest text/values into findings.
const emojiDefault=/\p{Emoji_Presentation}/u, pict=/\p{Extended_Pictographic}/u;
const segmenter=new Intl.Segmenter('ja',{granularity:'grapheme'});
export function hasUiEmoji(text) {
  for(const {segment:g} of segmenter.segment(text)) {
    if(g.includes('\u20e3') || (!g.includes('\ufe0e') && (emojiDefault.test(g) || (g.includes('\ufe0f') && pict.test(g)))))return true;
  }
  return false;
}
const excluded='[data-qa-content],input,textarea,select,[contenteditable]:not([contenteditable="false"]),script,style,template';
const marker='[data-qa-copy],[data-qa-icon],[data-qa-action]';
function uiText(node,includeHidden=false) {
  if(node.nodeType===3)return node.nodeValue || '';
  if(node.nodeType!==1 || node.matches(excluded) || (!includeHidden && node.hasAttribute('hidden')) ||
    (node.localName==='svg' || (!includeHidden && node.getAttribute('aria-hidden')==='true')))return '';
  return Array.from(node.childNodes,n=>uiText(n,includeHidden)).join(' ');
}
function named(el) {
  const labelled=el.getAttribute('aria-labelledby');
  // A referenced DOM node can be visually hidden. Refuse user-owned/dynamic names for this contract.
  if(labelled?.trim())return labelled.trim().split(/\s+/).some(id=>{
    const n=el.ownerDocument.getElementById(id);
    return n && !n.closest(excluded) && (n.getAttribute('aria-label')?.trim() || uiText(n,true).trim());
  });
  return !!el.getAttribute('aria-label')?.trim();
}
export function auditUiSymbols(root) {
  const scope=[...(root.matches?.(marker)?[root]:[]),...root.querySelectorAll(marker)].filter(el=>!el.closest(excluded));
  const findings=[];
  for(const [index,el] of scope.entries()){
    const flag=code=>findings.push({index,code}); // No text, label, CSS selector, filename or user data in the result.
    if(el.hasAttribute('data-qa-copy') && hasUiEmoji(uiText(el)))flag('emoji-in-ui-copy');
    if(el.hasAttribute('data-qa-copy') && hasUiEmoji(el.getAttribute('aria-label')||''))flag('emoji-in-control-name');
    if(el.hasAttribute('data-qa-icon')){
      const kind=el.getAttribute('data-qa-icon');
      if(el.localName!=='svg')flag('icon-not-svg');
      else if(kind==='decorative') {
        if(el.getAttribute('aria-hidden')!=='true')flag('decorative-svg-not-hidden');
      } else if(kind==='informative'){
        if(el.getAttribute('role')!=='img')flag('figure-role-missing');
        if(el.closest('[hidden],[aria-hidden="true"]'))flag('figure-hidden');
        if(!named(el)&&!el.querySelector(':scope > title')?.textContent.trim())flag('figure-name-missing');
      }else flag('unrecognized-icon-role');
    }
    if(el.getAttribute('data-qa-action')==='icon' && !named(el))
      flag('icon-action-name-missing');
  }
  return {targets:scope.length,ok:scope.length>0 && !findings.length,findings};
}
