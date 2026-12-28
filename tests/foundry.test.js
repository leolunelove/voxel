import {test} from 'node:test';import assert from 'node:assert/strict';import * as T from '../vendor/three.module.js';import {FoundryWorld} from '../src/game/foundry-world.js';import {Player} from '../src/game/player.js';import {freshState} from '../src/game/rules.js';import {CELL_WAKE,cellRoute,mineRoute,terraceFloor,PIT,inBox,MINE_OFFSET,containmentRoute,inHunt,HUNT_OPTIONS} from '../src/game/foundry-layout.js';import {insideArrival,arrivalFloor} from '../src/game/arrival-campus.js';import {loadIntake,advanceIntake} from '../src/game/foundry-arrival.js';
globalThis.document={createElement:()=>({getContext:()=>({createRadialGradient:()=>({addColorStop(){}}),fillRect(){},strokeRect(){},fillText(){},clearRect(){},beginPath(){},moveTo(){},lineTo(){},stroke(){},measureText:s=>({width:s.length*10})})})};
const make=(stage=5,level=0)=>{const w=new FoundryWorld(new T.Scene());w.configure({...freshState(),mineLevel:level});w.setIntake(stage);w.update(2,true);return {w,p:new Player(new T.PerspectiveCamera(),{keys:new Set(),yaw:0,pitch:0},w)};};
function route(p,points){for(let i=1;i<points.length;i++){const a=points[i-1],b=points[i],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])*12);for(let j=0;j<=n;j++){const x=a[0]+(b[0]-a[0])*j/n,z=a[1]+(b[1]-a[1])*j/n,y=inBox(x,z,PIT)?Math.max(...[-.28,.28].flatMap(dx=>[-.28,.28].map(dz=>terraceFloor(x+dx,z+dz))))+1.65:insideArrival(x,z)?Math.max(...[-.28,.28].flatMap(dx=>[-.28,.28].map(dz=>arrivalFloor(x+dx,z+dz))))+1.65:2.65;p.world.update(0,true,{x,y,z});assert.ok(p.fits(new T.Vector3(x,y+.01,z)),'blocked '+[x,y,z]);}}}
test('replacement world has no old strict campus; new containment checkpoint is isolated from legacy rooms',()=>{const {w}=make();assert.ok(w.foundry);assert.equal(w.strictPrison,undefined);assert.equal(w.trainingGates.length,2);assert.equal(w.trees.length,0);assert.equal(w.solid(30,2,-20),true);assert.equal(w.solid(-40,2,40),true);assert.equal(w.solid(40,2,10),true);});
test('integrated bus, reception, actual tool doorway and compact Cell 07 form one gated route',()=>{const {w,p}=make(0);route(p,[[0,78.496],[0,74.75],[3.9,74.75],[3.9,64.9],[2.88,60.64],[2.88,54.448],[.288,54.448]]);w.setIntake(1);w.update(2,true);route(p,[[.288,54.448],[2.88,54.448]]);assert.equal(p.fits(new T.Vector3(9.36,2.65,50.65)),false);w.setIntake(2);w.update(2,true);route(p,[[2.88,54.448],[9.36,54.448],[9.36,50.65],[9.36,46.4]]);assert.equal(p.fits(new T.Vector3(9.36,2.65,42)),false);w.setIntake(3);w.update(2,true);route(p,[[9.36,46.4],[9.36,27],[4,27],[4,16]]);route(p,cellRoute);assert.ok(p.fits(new T.Vector3(...CELL_WAKE)));});
test('permanent terraced descent and escape remain clear at every mine upgrade',()=>{for(let level=0;level<3;level++){const {w,p}=make(5,level);route(p,mineRoute);route(p,[...mineRoute].reverse());assert.equal(terraceFloor(-5,-25),-5);const count=w.blocks.size;assert.ok(count>30);const m=w.meshes[0];w.remove(m);assert.equal(w.blocks.size,count-1);assert.ok(w.excavated.has(m.userData.key));route(p,mineRoute);}});
test('arrival includes the assigned cell and preserves completed legacy characters',()=>{const s=loadIntake(null,freshState());for(const a of ['search','checkin','issue','cell','sell'])assert.equal(advanceIntake(s,a),true);assert.equal(s.stage,5);assert.equal(loadIntake({version:2,stage:4},freshState()).stage,5);assert.equal(loadIntake(JSON.parse(JSON.stringify(s)),freshState()).stage,5);});
test('real movement descends and climbs the permanent mine ramp without jumping',()=>{const {w,p}=make();p.position.set(3,2.65,-12);p.grounded=true;p.input.keys.add('KeyW');for(let n=0;n<370;n++)p.step(1/120);assert.ok(p.position.y< -2);p.input.keys.clear();p.input.keys.add('KeyS');for(let n=0;n<500;n++)p.step(1/120);assert.ok(p.position.z> -12,'return '+p.position.toArray());assert.ok(p.position.y>2.6);});
test('integrated arrival stairs work at full player body width and settle at yard level',()=>{const {w,p}=make(0);p.position.set(0,3.415,78.496);p.grounded=true;p.input.keys.add('KeyW');for(let n=0;n<106;n++)p.step(1/120);p.input.keys.clear();p.input.keys.add('KeyD');for(let n=0;n<110;n++)p.step(1/120);p.input.keys.clear();for(let n=0;n<90;n++)p.step(1/120);assert.ok(p.position.x>3.6);assert.ok(Math.abs(p.position.y-2.65)<.03);});
test('Cell 07 wake position fits an adult body and the direct return passage remains clear',()=>{const {w,p}=make();p.position.fromArray(CELL_WAKE);assert.ok(p.fits(p.position));route(p,[...cellRoute].reverse());assert.ok(w.arrival.checked);});
test('the new yard has one obvious mine approach, a reachable pay counter and no redundant north cell exit',()=>{const {w,p}=make();route(p,[[7,16],[7,-12]]);route(p,[[7,16],[7,22],[13,22],[17.5,22]]);assert.equal(p.fits(new T.Vector3(-26,2.65,5)),false);assert.equal(w.solid(-15,2,1),true);assert.equal(w.solid(-30,2,-20),true);});
test('translated ore still collides and removal clears that exact rendered block',()=>{const {w}=make();const m=w.meshes[0],p=m.position;assert.equal(p.x,m.userData.x+MINE_OFFSET+.5);assert.equal(w.solid(p.x,p.y,p.z),true);w.remove(m);assert.equal(w.solid(p.x,p.y,p.z),false);});
test('the guided first-shift loop uses actual portals in both directions',()=>{const {p}=make(4);route(p,[[...CELL_WAKE.filter((_,i)=>i!==1)],[-26,19.4],[-26,14],[-7,14],[7,7],[7,-10],[7,-12],[3,-12],[3,-17]]);route(p,[[3,-17],[3,-12],[7,-12],[7,14],[10.8,22],[13,22],[17.5,22]]);});

test('new Containment checkpoint opens at 60 blocks; the full dogleg and return fit the player',()=>{const {w,p}=make();const s={...freshState(),mined:59};w.configure(s);w.syncTrainingAccess({},true);assert.equal(p.fits(new T.Vector3(14.5,2.65,30)),false);s.mined=60;w.configure(s);w.syncTrainingAccess({},true);w.update(2,true);route(p,containmentRoute);route(p,[...containmentRoute].reverse());assert.equal(inHunt(new T.Vector3(25,2.65,38)),false);assert.equal(inHunt(new T.Vector3(25,2.65,41)),true);assert.equal(HUNT_OPTIONS.spawns.length,3);for(const [,x,z]of HUNT_OPTIONS.spawns)assert.ok(p.fits(new T.Vector3(x,2.65,z)));assert.equal(p.fits(new T.Vector3(19.5,2.65,45)),false);});

test('Containment introduces the nearby crawler before distant holding-cell threats',()=>{const p=new T.Vector3(25,2.65,40);const enemies=HUNT_OPTIONS.spawns.map(([,x,z])=>({root:{position:{x,z}},hp:52,maxHp:52}));assert.equal(HUNT_OPTIONS.canAct(enemies[0],p),true);assert.equal(HUNT_OPTIONS.canAct(enemies[1],p),false);assert.equal(HUNT_OPTIONS.canAct(enemies[2],p),false);enemies[1].hp=32;assert.equal(HUNT_OPTIONS.canAct(enemies[1],p),true);});

test('an overdue occupied mine keeps holes and the player position; leaving safely refills once',()=>{const {w,p}=make();const s=w.state,m=w.meshes[0],key=m.userData.key,before=w.blocks.size;w.update(200,true,{x:7,y:2.65,z:16});assert.equal(w.elapsed,0);w.remove(m);p.position.set(3,1.65,-16);const position=p.position.clone(),progress=JSON.stringify(s);w.update(151,true,p.position);w.update(10,true,p.position);assert.equal(w.refillWaiting,true);assert.equal(w.blocks.has(key),false);assert.equal(w.refillEvent,undefined);assert.deepEqual(p.position,position);const next=w.meshes[0];w.remove(next);assert.equal(w.blocks.size,before-2);w.update(.1,true,{x:7,y:2.65,z:16});assert.equal(w.blocks.size,before);assert.equal(w.excavated.size,0);assert.equal(w.refillEvent,true);assert.equal(JSON.stringify(s),progress);assert.deepEqual(p.position,position);});

test('live direction targets can be walked through every prison doorway and wing turn',async()=>{const {workRoute,DUTY_ROUTES}=await import('../src/game/work-route.js');const {w,p}=make();w.configure({...freshState(),mined:200});w.syncTrainingAccess({},true);w.update(2,true);const cases=[[[7,16],'cell'],[[-27,19.4],'mine'],[[3,-17],'pay'],[[17.5,22],'timber'],[[42,-12],'pay'],[[7,16],'attack'],[[25,41],'pay'],[[7,16],'archery'],[[44.5,30],'pay'],[[7,16],'dungeon'],[[3,-17],'dungeon'],[[-29.3,19.4],'dungeon'],[[25,41],'dungeon'],[[-3,40],'pay']];for(const [start,goal]of cases){p.position.set(start[0],w.stepHeight(...start)+1.66,start[1]);let reached=false;const end=DUTY_ROUTES[goal].at(-1);for(let n=0;n<16000;n++){if(Math.hypot(p.position.x-end[0],p.position.z-end[1])<.8){reached=true;break;}const t=workRoute(p.position,5,false,goal);const dx=t.x-p.position.x,dz=t.z-p.position.z,d=Math.hypot(dx,dz),step=Math.min(.06,d);const next=p.position.clone();next.x+=dx/d*step;next.z+=dz/d*step;next.y=w.stepHeight(next.x,next.z)+1.66;w.update(0,true,next);assert.ok(p.fits(next),goal+' blocked '+next.toArray()+' target '+JSON.stringify(t));p.position.copy(next);}assert.ok(reached,goal+' route loop '+p.position.toArray());}});

test('forgiving intake zones cover real standing positions at both counters without crossing their walls',async()=>{const {intakeInteraction}=await import('../src/game/foundry-arrival.js');const {p}=make(0);for(const x of [0,1.5,3,4.5,5.8])for(const z of [54.5,55.8,57]){const v=new T.Vector3(x,2.66,z);assert.ok(p.fits(v),'counter front blocked '+v.toArray());assert.ok(intakeInteraction(0,v).ready);assert.ok(intakeInteraction(1,v).ready);}const {p:issued}=make(2);for(const x of [9.05,9.8,10.5])for(const z of [44.6,46.4,48.8]){const v=new T.Vector3(x,2.66,z);assert.ok(issued.fits(v),'issue approach blocked '+v.toArray());assert.ok(intakeInteraction(2,v).ready);}assert.equal(intakeInteraction(2,new T.Vector3(9.36,2.66,51.3)).ready,false);});


test('Reception doors have solid closed leaves, swing before a walking player reaches them, and open from both sides',()=>{const {w,p}=make(0),d=w.doors.find(d=>d.id==='Reception');assert.ok(d);assert.equal(d.leaves.length,2);assert.ok(d.leaves.every(l=>l.panel.parent===l.hinge));assert.equal(p.fits(new T.Vector3(2.88,2.65,63.016)),false);p.position.set(2.88,2.65,67);p.grounded=true;p.input.keys.add('KeyW');for(let n=0;n<260;n++){w.update(1/120,false,p.position);p.step(1/120);}assert.ok(p.position.z<62,'walking blocked '+p.position.toArray());p.input.keys.clear();w.update(1,true,{x:2.88,y:2.65,z:57});assert.equal(d.open,false);assert.equal(d.amount,0);w.update(1,true,{x:2.88,y:2.65,z:60.5});assert.ok(d.open);assert.ok(p.fits(new T.Vector3(2.88,2.65,63.016)));w.update(1,true,{x:2.88,y:2.65,z:63});assert.ok(d.open,'threshold remains safe');});
test('Cell 07 remains secure before assignment and opens from the inspection aisle or inside the cell',()=>{const {w,p}=make(2),d=w.doors.find(d=>d.id==='Cell 07'),threshold=new T.Vector3(-28,2.65,19.4);w.update(1,true,{x:-26,y:2.65,z:19.4});assert.equal(d.open,false);assert.equal(p.fits(threshold),false);w.setIntake(3);w.update(1,true,{x:-26,y:2.65,z:19.4});assert.ok(d.open);assert.ok(p.fits(threshold));w.update(1,true,{x:-22,y:2.65,z:19.4});assert.equal(d.open,false);w.update(1,true,{x:-30,y:2.65,z:19.4});assert.ok(d.open);assert.ok(p.fits(threshold));w.update(1,true,{x:-28,y:8,z:19.4});assert.equal(d.open,false,'roof proximity does not operate the lock');});

test('dynamic blocker updates reuse their arrays and boxes while preserving physical queries',()=>{const {w}=make();const array=w.blockers;w.configure({...freshState(),mined:120});w.syncTrainingAccess({},true);w.update(.1,false,{x:7,y:2.65,z:16});const gate=w.trainingGates[0];gate.open=false;w.update(.1,false,{x:7,y:2.65,z:16});const collider=gate.collider;for(let i=0;i<30;i++)w.update(1/60,false,{x:7,y:2.65,z:16});assert.equal(w.blockers,array);assert.equal(gate.collider,collider);const ray=new T.Ray(new T.Vector3(7,2.65,16),new T.Vector3(0,0,-1));w.obstructed(ray,2);const point=w.obstructionPoint;w.obstructed(ray,3);assert.equal(w.obstructionPoint,point);});

import {underblockAccess,atUnderblockSeal,entryDepth} from '../src/game/underblock-entry-rules.js';
import {campLevel} from '../src/game/camp-rules.js';
test('Underblock rejects a locked approach, then opens in both directions for a full stair walk',()=>{
 const {w,p}=make(),state={...freshState(),mined:199};
 w.configure(state);
 const move=(key,frames)=>{
  p.input.keys.clear();p.input.keys.add(key);
  for(let i=0;i<frames;i++){w.update(1/120,false,p.position);p.step(1/120);}
 };
 p.position.set(-3,2.65,25);p.grounded=true;
 move('KeyS',240);
 assert.equal(campLevel(state),4);assert.equal(w.grille.open,false);
 assert.ok(p.position.z>29&&p.position.z<30);
 assert.equal(w.solid(-3,2,32),true);
 state.mined++;w.configure(state);assert.equal(campLevel(state),5);
 move('KeyS',405);
 assert.ok(atUnderblockSeal(p.position),p.position.toArray().join());
 assert.ok(Math.abs(p.position.y+.35)<.05);
 assert.equal(entryDepth(p.position),1);
 assert.equal(w.grille.open,false);
 move('KeyW',530);
 assert.ok(p.position.z<27&&Math.abs(p.position.y-2.65)<.05,p.position.toArray().join());
 assert.equal(w.doorSounds.filter(s=>s==='grille-open').length,2);
});
test('Underblock honours earlier dungeon records only and the seal requires lower floor contact',()=>{
 const {w}=make();
 assert.equal(underblockAccess(w.state,{xp:900,archeryXP:900}),false);
 for(const record of [{dungeonXP:160},{completions:1}]){
  w.syncTrainingAccess(record);
  w.update(0,true,{x:-3,y:2.65,z:29});
  assert.equal(w.grille.amount,1);
  assert.equal(w.solid(-3,0,40),false);
 }
 assert.equal(atUnderblockSeal({x:-3,y:2.65,z:41}),false);
 assert.equal(atUnderblockSeal({x:9,y:2.65,z:41}),false);
 assert.equal(entryDepth({x:9,z:41}),0);
});
