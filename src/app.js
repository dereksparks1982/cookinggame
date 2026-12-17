import {VERSION,EXPERIMENTS} from "./content/catalog.js";
import {createSession,dispatch,tick,describe} from "./simulation/engine.js";
let session=createSession();
let previous=performance.now(), ms=0;
const $=(id)=>document.getElementById(id);
const time=(s)=>[Math.floor(s/3600),Math.floor(s%3600/60),s%60].map(n=>String(n).padStart(2,"0")).join(":");
const refs={};
function act(action){
  try {dispatch(session,action);render();}
  catch(e){$("status").textContent=e.message;}
}
function create(tag,cls,text){const el=document.createElement(tag);if(cls)el.className=cls;if(text!==undefined)el.textContent=text;return el}
function makeStation(id,t){
  const article=create("article","station");
  article.append(create("h2","",t.title),create("span","meta",t.equipment),create("p","",t.description));
  const params=create("div","params"), inputs={};
  for(const p of t.parameters){
    const label=create("label",""),value=create("span","",p.label+" ("+p.unit+")"),input=create("input","");
    input.type="number";input.min=p.min;input.max=p.max;input.step=p.step;input.value=p.value;input.required=true;
    input.addEventListener("change",()=>{
      if(input.checkValidity())act({type:"setParameter",station:id,key:p.key,value:input.valueAsNumber});
      else input.value=session.stations[id].parameters[p.key];
    });
    label.append(value,input);params.append(label);inputs[p.key]=input;
  }
  const heat=create("div","heat"),label=create("label",""),heatVal=create("strong",""),slider=create("input","");
  const caption=create("span","","Equipment setting");slider.type="range";slider.min=t.heat.min;slider.max=t.heat.max;slider.step=t.heat.step;slider.value=t.heat.value;slider.id=id+"-heat";label.htmlFor=slider.id;
  label.append(caption,heatVal);heat.append(label,slider);
  slider.addEventListener("input",()=>act({type:"setHeat",station:id,value:Number(slider.value)}));
  const metrics=create("div","metrics"),status=create("div","station-status");
  const buttons=create("div","controls"),start=create("button","","Start"),stop=create("button","secondary","Remove"),reset=create("button","secondary","Reset");
  for(const btn of [start,stop,reset])btn.type="button";
  start.onclick=()=>act({type:"start",station:id});stop.onclick=()=>act({type:"stop",station:id});reset.onclick=()=>act({type:"resetStation",station:id});
  buttons.append(start,stop,reset);
  article.append(params,heat,metrics,status,buttons);$("stations").append(article);
  refs[id]={inputs,slider,heatVal,metrics,status,start,stop,reset};
}
for(const [id,t] of Object.entries(EXPERIMENTS))makeStation(id,t);
$("version").textContent="v"+VERSION;
function render(){
  $("clock").textContent=time(session.elapsed);$("status").textContent=session.paused?"Paused":"Real time · 1×";
  $("pause").textContent=session.paused?"Resume":"Pause";
  for(const [id,s] of Object.entries(session.stations)){
    const r=refs[id];
    for(const [key,input] of Object.entries(r.inputs)){if(document.activeElement!==input)input.value=s.parameters[key];input.disabled=s.started;}
    r.slider.value=s.heat;r.heatVal.textContent=s.heat+" °C";
    r.start.disabled=s.active;r.stop.disabled=!s.active;
    r.status.textContent=(s.active?"Running":s.started?"Removed / resting":"Ready")+" · "+time(s.elapsed);
    for(const [i,[label,val,unit]] of describe(s).entries()){
      let tile=r.metrics.children[i];
      if(!tile){tile=create("div","");tile.append(create("span","",label),create("strong",""));r.metrics.append(tile);}
      tile.lastChild.textContent=val+(unit?" "+unit:"");
    }
  }
  const log=$("activity"),recent=session.actions.slice(-6).reverse();
  log.replaceChildren(...(recent.length?recent.map(a=>create("li","",time(a.at)+" · "+(EXPERIMENTS[a.station]?.title??"Session")+" · "+a.type+(a.key?" "+a.key:"")+(a.value!==undefined?" "+a.value:""))):[create("li","","No actions yet.")]));
}
$("pause").onclick=()=>{act({type:session.paused?"resume":"pause"});previous=performance.now();ms=0;};
$("reset").onclick=()=>{if(window.confirm("Reset all experimental workstations and session time?")){session=createSession();previous=performance.now();ms=0;render();}};
document.addEventListener("visibilitychange",()=>{
  if(document.hidden&&!session.paused)act({type:"pause"});
  previous=performance.now();ms=0;
});
function loop(now){
  const delta=now-previous;previous=now;
  if(!session.paused){
    if(delta>5000){act({type:"pause"});ms=0;}
    else {ms+=delta;const seconds=Math.floor(ms/1000);if(seconds){ms-=seconds*1000;tick(session,seconds);render();}}
  }
  requestAnimationFrame(loop);
}
render();requestAnimationFrame(loop);
