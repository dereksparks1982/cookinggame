import test from "node:test";
import assert from "node:assert/strict";
import {createSession,dispatch,tick,snapshot,restore,describe} from "../src/simulation/engine.js";
import {EXPERIMENTS} from "../src/content/catalog.js";
const command=(s,type,station,value,key)=>dispatch(s,{type,station,value,key});
const start=(s,id)=>command(s,"start",id);
const param=(s,id,key,value)=>command(s,"setParameter",id,value,key);

test("initial state has all known stations and provenance",()=>{
 const s=createSession();
 assert.deepEqual(Object.keys(s.stations),Object.keys(EXPERIMENTS));
 for(const [id,station] of Object.entries(s.stations)){
  assert.equal(station.active,false);
  assert.equal(EXPERIMENTS[id].provenance.status,"illustrative");
  assert.ok(describe(station).every(x=>Number.isFinite(x[1])));
 }
});
test("one second advances all active stations equally, inactive stations stay idle",()=>{
 const s=createSession();start(s,"meat");start(s,"sugar");tick(s,10);
 assert.equal(s.elapsed,10);
 assert.equal(s.stations.meat.elapsed,10);
 assert.equal(s.stations.sugar.elapsed,10);
 assert.equal(s.stations.dough.elapsed,0);
});
test("pause freezes simulation and resume continues",()=>{
 const s=createSession();start(s,"meat");tick(s,10);dispatch(s,{type:"pause"});
 const before=snapshot(s);tick(s,500);assert.deepEqual(snapshot(s),before);
 dispatch(s,{type:"resume"});tick(s,1);assert.equal(s.elapsed,11);
});
test("thicker meat has slower core heating; hotter equipment raises surface temperature",()=>{
 const a=createSession(), b=createSession(), c=createSession();
 param(a,"meat","thickness",1);param(b,"meat","thickness",5);param(c,"meat","thickness",5);
 command(c,"setHeat","meat",220);
 for(const s of [a,b,c]){start(s,"meat");tick(s,240);}
 assert.ok(a.stations.meat.metrics.core>b.stations.meat.metrics.core);
 assert.ok(c.stations.meat.metrics.surface>b.stations.meat.metrics.surface);
});
test("meat core lags surface and retains carryover after removal",()=>{
 const s=createSession();start(s,"meat");tick(s,180);
 const m=s.stations.meat.metrics;assert.ok(m.surface>m.core);
 const core=m.core,surface=m.surface;
 command(s,"stop","meat");tick(s,15);
 assert.ok(m.surface<surface);assert.ok(m.core>core);assert.equal(s.stations.meat.elapsed,180);
});
test("sugar mixture concentrates with water loss under heat",()=>{
 const s=createSession();start(s,"sugar");tick(s,1800);
 const m=s.stations.sugar.metrics;
 assert.ok(m.waterRemaining<80);
 assert.ok(m.concentration>200/280);
 assert.ok(m.concentration<=1);
});
test("water amount changes initial sugar concentration",()=>{
 const a=createSession(),b=createSession();
 param(a,"sugar","water",25);param(b,"sugar","water",200);
 assert.ok(a.stations.sugar.metrics.concentration>b.stations.sugar.metrics.concentration);
});
test("sugar heating is not identical for different settings",()=>{
 const a=createSession(),b=createSession();
 command(a,"setHeat","sugar",80);command(b,"setHeat","sugar",200);
 start(a,"sugar");start(b,"sugar");tick(a,900);tick(b,900);
 assert.ok(a.stations.sugar.metrics.waterRemaining>b.stations.sugar.metrics.waterRemaining);
});
test("no yeast means no growth in this provisional dough model",()=>{
 const a=createSession(),b=createSession();param(b,"dough","yeast",0);
 start(a,"dough");start(b,"dough");tick(a,1800);tick(b,1800);
 assert.ok(a.stations.dough.metrics.volume>1);
 assert.equal(b.stations.dough.metrics.volume,1);
});
test("hydration changes volume response",()=>{
 const a=createSession(),b=createSession();
 param(b,"dough","water",0);
 start(a,"dough");start(b,"dough");tick(a,600);tick(b,600);
 assert.ok(a.stations.dough.metrics.volume>b.stations.dough.metrics.volume);
});
test("station reset is independent and parameters lock after start",()=>{
 const s=createSession();start(s,"dough");start(s,"meat");tick(s,10);
 assert.throws(()=>param(s,"dough","yeast",0));
 command(s,"resetStation","dough");param(s,"dough","yeast",0);
 assert.equal(s.stations.dough.started,false);assert.equal(s.stations.meat.elapsed,10);
});
test("invalid commands do not mutate state",()=>{
 const s=createSession(),old=snapshot(s);
 for(const action of [{type:"bogus",station:"meat"},{type:"start",station:"__proto__"},{type:"setHeat",station:"sugar",value:NaN},{type:"setParameter",station:"dough",key:"yeast",value:-1}]){
  assert.throws(()=>dispatch(s,action));assert.deepEqual(snapshot(s),old);
 }
 assert.throws(()=>tick(s,-1));assert.throws(()=>tick(s,1.5));
});
test("chunked fixed-time updates give identical state",()=>{
 const a=createSession(),b=createSession();for(const s of [a,b]){for(const id of Object.keys(EXPERIMENTS))start(s,id);}
 tick(a,120);for(let i=0;i<120;i++)tick(b,1);
 assert.deepEqual(snapshot(a),snapshot(b));
});
test("snapshot round-trips independently and subsequent ticks match",()=>{
 const a=createSession();start(a,"meat");start(a,"sugar");tick(a,120);
 const serialized=JSON.stringify(snapshot(a));
 const b=restore(JSON.parse(serialized));assert.deepEqual(a,b);
 tick(a,30);tick(b,30);assert.deepEqual(a,b);
 b.stations.meat.metrics.core=100;assert.notEqual(a.stations.meat.metrics.core,b.stations.meat.metrics.core);
});
test("invalid snapshot schema, action history and metrics are rejected",()=>{
 const a=createSession();
 const version=snapshot(a);version.schemaVersion=999;assert.throws(()=>restore(version));
 const invalid=snapshot(a);invalid.stations.meat.metrics.core=Infinity;assert.throws(()=>restore(invalid));
 const action=snapshot(a);action.actions=[{at:9,type:"start",station:"meat"}];assert.throws(()=>restore(action));
});
test("real-time duration is exactly 1800 seconds without acceleration",()=>{
 const s=createSession();start(s,"dough");tick(s,1800);
 assert.equal(s.elapsed,1800);assert.equal(s.stations.dough.elapsed,1800);
});
