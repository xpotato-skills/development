const control=document.querySelector(".controls"), play=document.querySelector("#play"), stage=document.querySelector("#stage");
const steps=[...document.querySelectorAll("#steps li")], durations=[1600,1800,2300];
const reduction=matchMedia("(prefers-reduced-motion: reduce)");
let i=0,timer,playing=false,paused=false;
function cancel(){clearTimeout(timer);playing=false;}
function reset(){
  cancel();i=0;paused=false;
  steps.forEach(s=>s.removeAttribute("aria-current"));
  if(!stage)return;
  stage.textContent="再生前";play.textContent="手順を再生";
}
function show(){
  steps.forEach((s,j)=>j===i?s.setAttribute("aria-current","step"):s.removeAttribute("aria-current"));
  stage.textContent=`${i+1} / ${steps.length}`;play.textContent="一時停止";
  timer=setTimeout(()=>{
    if(++i<steps.length){show();return;}
    cancel();i=0;paused=false;play.textContent="もう一度再生";stage.textContent="再生終了";
  },durations[i]);
}
function sync(){reset();control.hidden=reduction.matches;}
play.addEventListener("click",()=>{
  if(playing){cancel();paused=true;play.textContent="再開";stage.textContent=`${i+1} / ${steps.length}　停止中`;return;}
  if(!paused)i=0;
  paused=false;playing=true;show();
});
reduction.addEventListener("change",sync);sync();
