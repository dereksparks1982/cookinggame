import {EXPERIMENTS} from "../content/catalog.js";
export const SCHEMA_VERSION=1;
const ROOM=22;
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const round=(n,d=2)=>Number(n.toFixed(d));
const clone=(x)=>JSON.parse(JSON.stringify(x));
const own=(o,k)=>Object.hasOwn(o,k);
function numeric(n,min,max,label) {
  if(typeof n!=="number" || !Number.isFinite(n) || n<min || n>max) throw new RangeError("Invalid "+label);
  return n;
}
function initMetrics(id,p) {
  if(id==="meat") return {surface:p.initialTemp,core:p.initialTemp,moistureLoss:0,heatExposure:0};
  if(id==="sugar") return {temperature:ROOM,waterRemaining:p.water,concentration:p.sugar/(p.sugar+p.water),scorch:0};
  return {temperature:ROOM,volume:1,fermentation:0,hydration:p.water/p.flour};
}
function createStation(id) {
  const t=EXPERIMENTS[id], p=Object.fromEntries(t.parameters.map(x=>[x.key,x.value]));
  return {id,active:false,started:false,heat:t.heat.value,elapsed:0,parameters:p,metrics:initMetrics(id,p)};
}
export function createSession(){
  return {schemaVersion:SCHEMA_VERSION,elapsed:0,paused:false,stations:Object.fromEntries(Object.keys(EXPERIMENTS).map(id=>[id,createStation(id)])),actions:[]};
}
function stationFor(session,id) {
  if(!own(EXPERIMENTS,id)||!own(session.stations,id)) throw new RangeError("Unknown station");
  return session.stations[id];
}
export function dispatch(session,action) {
  if(!action||typeof action.type!=="string") throw new TypeError("Invalid action");
  let normalized;
  if(action.type==="pause"||action.type==="resume"){
    session.paused=action.type==="pause";
    normalized={type:action.type};
  } else {
    const s=stationFor(session,action.station), t=EXPERIMENTS[s.id];
    switch(action.type) {
      case "setHeat":
        s.heat=numeric(action.value,t.heat.min,t.heat.max,"heat");
        normalized={type:"setHeat",station:s.id,value:s.heat}; break;
      case "setParameter": {
        if(s.started) throw new Error("Parameters are locked after starting; reset the station first.");
        const param=t.parameters.find(x=>x.key===action.key);
        if(!param) throw new RangeError("Unknown parameter");
        s.parameters[param.key]=numeric(action.value,param.min,param.max,param.key);
        s.metrics=initMetrics(s.id,s.parameters);
        normalized={type:"setParameter",station:s.id,key:param.key,value:s.parameters[param.key]}; break;
      }
      case "start": s.active=true; s.started=true; normalized={type:"start",station:s.id}; break;
      case "stop": s.active=false; normalized={type:"stop",station:s.id}; break;
      case "resetStation": session.stations[s.id]=createStation(s.id);normalized={type:"resetStation",station:s.id};break;
      default: throw new RangeError("Unknown action");
    }
  }
  session.actions.push({at:session.elapsed,...normalized});
  return session;
}
// Heuristic examples, not a calibrated heat-transfer, candy, or fermentation model.
function updateMeat(s) {
  const m=s.metrics,p=s.parameters;
  const environment=s.active?s.heat:ROOM;
  const oldSurface=m.surface,oldCore=m.core;
  const exchange=(oldSurface-oldCore)*0.009/(p.thickness*p.thickness);
  m.surface=oldSurface+(environment-oldSurface)*(s.active?0.018:0.012)-exchange;
  m.core=oldCore+exchange;
  m.heatExposure+=Math.max(0,m.surface-75)/6000;
  m.moistureLoss=clamp(m.moistureLoss+Math.max(0,m.surface-50)*0.0000015,0,1);
}
function updateSugar(s) {
  const m=s.metrics,p=s.parameters;
  const heat=s.active?s.heat:ROOM;
  const concentration=p.sugar/(p.sugar+m.waterRemaining);
  const boilProxy=100+35*concentration*concentration;
  const available=Math.max(0,heat-boilProxy);
  if(s.active&&m.waterRemaining>0.05&&m.temperature>=boilProxy-2&&available>0){
    m.temperature=Math.min(boilProxy,m.temperature+0.013*(heat-m.temperature));
    m.waterRemaining=Math.max(0,m.waterRemaining-available*0.00065);
  } else {
    m.temperature+=(heat-m.temperature)*0.012;
  }
  m.concentration=p.sugar/(p.sugar+m.waterRemaining);
  m.scorch=clamp(m.scorch+Math.max(0,m.temperature-155)*0.000012,0,1);
}
function updateDough(s) {
  const m=s.metrics,p=s.parameters;
  const environment=s.active?s.heat:ROOM;
  m.temperature+=(environment-m.temperature)*0.003;
  const warmth=clamp(1-Math.abs(m.temperature-28)/18,0,1);
  const hydration=clamp(1-Math.abs(m.hydration-0.65)/0.65,0,1);
  const yeastFactor=clamp(p.yeast/p.flour*50,0,2);
  if(s.active) m.fermentation=clamp(m.fermentation+0.00025*warmth*hydration*yeastFactor,0,2);
  m.volume=1+m.fermentation;
}
export function tick(session,seconds=1) {
  if(!Number.isSafeInteger(seconds)||seconds<0||seconds>3600) throw new RangeError("Expected 0–3600 integer seconds");
  if(session.paused) return session;
  for(let i=0;i<seconds;i++){
    session.elapsed++;
    for(const s of Object.values(session.stations)){
      if(!s.started) continue;
      if(s.active) s.elapsed++;
      if(s.id==="meat") updateMeat(s);
      else if(s.id==="sugar") updateSugar(s);
      else updateDough(s);
    }
  }
  return session;
}
export function snapshot(session){return clone(session)}
function validateSnapshot(data) {
  if(!data||data.schemaVersion!==SCHEMA_VERSION||typeof data.paused!=="boolean"||!Number.isSafeInteger(data.elapsed)||data.elapsed<0|| !Array.isArray(data.actions)||!data.stations) throw new Error("Invalid or unsupported snapshot");
  if(Object.keys(data.stations).length!==Object.keys(EXPERIMENTS).length) throw new Error("Incorrect station count");
  for(const [id,t] of Object.entries(EXPERIMENTS)){
    const s=data.stations[id];
    if(!s||s.id!==id||typeof s.active!=="boolean"||typeof s.started!=="boolean"||s.active&&!s.started||!Number.isSafeInteger(s.elapsed)||s.elapsed<0||s.elapsed>data.elapsed) throw new Error("Invalid station");
    numeric(s.heat,t.heat.min,t.heat.max,"heat");
    if(!s.parameters||Object.keys(s.parameters).length!==t.parameters.length)throw new Error("Invalid parameters");
    for(const p of t.parameters)numeric(s.parameters[p.key],p.min,p.max,p.key);
    const keys=Object.keys(initMetrics(id,s.parameters));
    if(!s.metrics||Object.keys(s.metrics).length!==keys.length||keys.some(k=>!Number.isFinite(s.metrics[k])))throw new Error("Invalid metrics");
  }
  let previous=-1;
  for(const a of data.actions){
    if(!a||!Number.isSafeInteger(a.at)||a.at<previous||a.at>data.elapsed||!["pause","resume","setHeat","setParameter","start","stop","resetStation"].includes(a.type)) throw new Error("Invalid action history");
    if(!["pause","resume"].includes(a.type)){
      if(!own(EXPERIMENTS,a.station))throw new Error("Invalid action station");
      const t=EXPERIMENTS[a.station];
      if(a.type==="setHeat")numeric(a.value,t.heat.min,t.heat.max,"recorded heat");
      if(a.type==="setParameter"){
        const p=t.parameters.find(x=>x.key===a.key); if(!p)throw new Error("Invalid action parameter");
        numeric(a.value,p.min,p.max,p.key);
      }
    }
    previous=a.at;
  }
}
export function restore(data){
  validateSnapshot(data);
  return clone(data);
}
export function describe(s){
  const m=s.metrics;
  if(s.id==="meat")return [
    ["Surface",round(m.surface,1),"°C"],["Core",round(m.core,1),"°C"],["Moisture-loss proxy",round(m.moistureLoss*100,1),"%"],["Heat exposure",round(m.heatExposure,2),""]
  ];
  if(s.id==="sugar")return [
    ["Simulated temperature",round(m.temperature,1),"°C"],["Water remaining",round(m.waterRemaining,1),"g"],["Sugar concentration",round(m.concentration*100,1),"%"],["Scorch proxy",round(m.scorch*100,1),"%"]
  ];
  return [["Simulated temperature",round(m.temperature,1),"°C"],["Relative volume",round(m.volume,3),"×"],["Hydration ratio",round(m.hydration*100,1),"%"],["Fermentation proxy",round(m.fermentation,3),""]];
}
