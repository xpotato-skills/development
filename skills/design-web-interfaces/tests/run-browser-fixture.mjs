// Optional, local-only Chromium smoke test. No npm dependencies or existing browser profile.
import {createServer} from 'node:http';
import {spawn} from 'node:child_process';
import {readFile,mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,resolve,dirname,basename} from 'node:path';
const executable=process.argv[2];if(!executable)throw new Error('Pass the absolute path to a Chromium-family browser.');
const widths=[320,390,1024];
const fixture=await readFile(new URL('fixture.html',import.meta.url));
const probe=await readFile(new URL('../scripts/layout-probe.mjs',import.meta.url));
const symbols=await readFile(new URL('../scripts/ui-symbols.mjs',import.meta.url));
const symbolCases=await readFile(new URL('symbol-cases.mjs',import.meta.url));
const shell='<!doctype html><html lang="ja"><title>回帰試験</title><body><script>'+
'(async()=>{for(const width of '+JSON.stringify(widths)+'){let f=document.createElement("iframe");f.style.cssText="width:"+width+"px;height:680px;border:0";f.src="/fixture";const done=new Promise(ok=>f.onload=ok);document.body.append(f);await done;const doc=f.contentDocument;const proof=doc.documentElement.dataset;document.documentElement.setAttribute("data-case-"+width,proof.proof+":"+proof.width);if(proof.proof!=="passed")document.title=doc.title;f.remove();}})();</script>';
const server=createServer((req,res)=>{
  const route=({'/':['text/html',shell],'/fixture':['text/html',fixture],'/layout-probe.mjs':['text/javascript',probe],'/ui-symbols.mjs':['text/javascript',symbols],'/symbol-cases.mjs':['text/javascript',symbolCases]})[req.url];
  if (!Array.isArray(route)) {res.writeHead(404);res.end();return;}
  res.writeHead(200,{'Content-Type':route[0]+'; charset=utf-8','Cache-Control':'no-store'});res.end(route[1]);
});
await new Promise((ok,no)=>{server.on('error',no);server.listen(0,'127.0.0.1',ok)});
const profile=await mkdtemp(join(tmpdir(),'design-probe-'));
try {
  const port=server.address().port;
  const child=spawn(executable,['--headless=new','--disable-gpu','--no-first-run','--no-default-browser-check','--disable-background-networking','--disable-extensions','--disable-sync','--user-data-dir='+profile,'--virtual-time-budget=9000','--dump-dom','http://127.0.0.1:'+port+'/'],{windowsHide:true,stdio:['ignore','pipe','pipe']});
  let html='',err='';child.stdout.setEncoding('utf8');child.stderr.setEncoding('utf8');
  child.stdout.on('data',s=>{html=(html+s).slice(-56000)});child.stderr.on('data',s=>{err=(err+s).slice(-1500)});
  const timer=setTimeout(()=>child.kill(),30000);
  let code;try{code=await new Promise((ok,no)=>{child.once('error',no);child.once('close',ok)})}finally{clearTimeout(timer)}
  const results=widths.map(w=>[w,html.match(new RegExp('data-case-'+w+'="([^"]+)"'))?.[1]]);
  if(code!==0 || results.some(([w,v])=>v!=='passed:'+w)) {
    throw Error('Fixture failure (exit '+code+', stdout length '+html.length+'): '+JSON.stringify(results)+' '+(html.match(/<title>(.*?)<\/title>/s)?.[1]||err));
  }
  for (const [w] of results) console.log(w+' CSS px: theme swap, long value, selection/focus, undo, intentional shift/overflow and 8 symbol defect cases OK');
} finally {
  server.closeAllConnections();await new Promise(ok=>server.close(ok));
  // Only remove the isolated temporary directory created by this process.
  if(dirname(resolve(profile))===resolve(tmpdir())&&basename(profile).startsWith('design-probe-'))
    await rm(profile,{recursive:true,force:true,maxRetries:4,retryDelay:250});
}