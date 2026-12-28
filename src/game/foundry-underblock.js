import * as T from '../../vendor/three.module.js';
import {tickDoor} from './door-rules.js';
import {UNDERBLOCK as gate,ENTRY_STEPS,ENTRY_STEP_RUN as run,ENTRY_STEP_RISE as rise,
 STAIR_TOP,STAIR_END,SEAL_FLOOR as bottom,underblockAccess} from './underblock-entry-rules.js';

const iron=0x35383c,steel=0x62615c,rust=0x9b4c30,amber=0xed973e;
const half=gate.width/2;
export function buildUnderblock(w,a){
 const x=gate.x,z=gate.z,end=gate.end;
 const block=(dx,y,d,width,h,l,color,solid=false)=>a.box(x+dx,y,d,width,h,l,color,'',solid);
 const glow=w.mat(0xff9c40,1.3);
 function strip(...args){const m=block(...args,amber);m.material=glow;return m;}
 function light(y,d,power,color){
  const l=a.lamp(x,y,d,power,7,color);l.userData.alwaysOn=true;
 }
 // A recessed, double-leaf sally port. Each grille retracts into its own stone pier.
 const root=new T.Group();root.name='Underblock / retracting grille';w.scene.add(root);
 const status=new T.MeshBasicMaterial({color:0xff643a,toneMapped:false});
 const leaves=[];
 block(0,4.94,z,5.8,1.86,1.24,iron,true);
 block(0,5.92,z,6.15,.19,1.55,steel);
 block(0,4.13,z-.67,5.72,.13,.19,rust);
 w.sign(['UNDERBLOCK'],x,5.12,z-.63,4.25,.73,Math.PI);
 a.sign(['CLEARANCE 05'],x,4.48,z-.64,3.7,.34,Math.PI,true);
 for(const side of [-1,1]){
  const post=side*(half+.37);
  a.surface(x+post,2.52,z,.85,3.2,1.2,0xac9e8d,'stone',true);
  block(post,1.32,z,.99,.64,1.38,iron,true);
  block(post,2.77,z-.62,.49,2.17,.13,iron);
  block(post,2.76,z-.71,.17,1.83,.08,rust);
  block(post,3.53,z-.78,.32,.19,.12,amber).material=status;
  for(const y of [1.87,3.22])block(post,y,z-.8,.5,.08,.08,steel);
  const leaf=new T.Group();root.add(leaf);
  const bar=(dx,y,width,h,l,c)=>a.box(side*dx,y,0,width,h,l,c,'',false,leaf);
  for(let i=0;i<=6;i++)bar(.06+i*.31,2.52,.095,3.04,.12,iron);
  for(const y of [1.13,2.19,3.92])bar(1,y,2,.16,.17,steel);
  bar(.1,2.55,.16,3,.2,rust);
  bar(.24,2.2,.46,.43,.23,iron);
  bar(.22,2.2,.22,.07,.25,amber).material=status;
  leaves.push({leaf,side});
 }
 w.grille={root,leaves,status,open:false,amount:0,bounds:[new T.Box3(),new T.Box3()]};
 updateGrille(w,0,null,true);
 light(4,z-.9,15,0xffbc74);
 for(let i=-5;i<=5;i++){
  block(i*.34,1.028,z-.85,.13,.018,.52,i%2?iron:amber).rotation.y=-.44;
 }
 for(let d=21;d<29;d+=.95)block(0,1.03,d,.105,.018,.55,rust);
 for(let dx=1;dx<10;dx++)block(dx,1.03,21,.54,.018,.105,rust);

 // The flight is cut into the foundation. The roof drops in bays with the stairs.
 block(0,.89,(z+STAIR_TOP)/2,4,.22,STAIR_TOP-z,steel);
 for(let i=0;i<ENTRY_STEPS;i++){
  const y=1-(i+1)*rise,d=STAIR_TOP+(i+.5)*run;
  block(0,y-.18,d,4,.36,run,0x827d72);
  block(0,y-.042,d+run/2-.02,3.94,.08,.06,iron);
  for(const s of [-1,1])strip(s*1.41,y+.006,d+run/2-.065,.36,.013,.085);
 }
 for(const s of [-1,1]){
  a.surface(x+s*2.15,1.14,(end+z)/2,.3,6.7,end-z,0x968679,'brick',true);
  // Riveted supports and copper service pipes frame the descent.
  for(let i=0;i<5;i++){
   const d=STAIR_TOP+i*run*3,y=1-i*.75;
   block(s*1.91,y+1.65,d,.18,3.62,.18,iron,true);
   block(s*1.81,y+.93,d,.15,.16,.22,rust);
   block(s*1.91,y+2.68,d,.19,.14,.32,steel);
  }
  for(const h of [.94,2.67]){
   const length=STAIR_END-STAIR_TOP;
   block(s*1.77,h+(1+bottom)/2,(STAIR_TOP+STAIR_END)/2,.105,.11,Math.hypot(length,1-bottom),h<2?amber:rust).rotation.x=Math.atan2(1-bottom,length);
  }
 }
 for(let i=0;i<4;i++){
  const d=STAIR_TOP+i*run*3,y=1-i*.75;
  block(0,y+3.46,d+run*1.5,4.3,.32,run*3,iron,true);
  if(i>0)block(0,y+3.82,d,4,.6,.16,iron,true);
  block(0,y+3.22,d,4,.18,.22,steel);
  if(i%2===1)light(y+3.02,d,14,0xff9245);
 }
 block(0,4.32,(z+STAIR_TOP)/2,4.3,.28,STAIR_TOP-z,iron,true);
 a.sign(['WORK YARD'],x,3.84,z+.32,2.85,.33);
 block(0,3.84,z+.27,4,.42,.08,iron,true);

 // Lower seal chamber. A segmented metal blast door carries the prison's ember X.
 const middle=(STAIR_END+end)/2;
 a.surface(x,bottom-.1,middle,4,.2,end-STAIR_END,0x998c7b,'ground');
 block(0,bottom+4.14,STAIR_END,4,.68,.15,iron,true);
 block(0,bottom+3.73,middle,4.4,.3,end-STAIR_END,iron,true);
 block(0,bottom+1.85,end,4.4,4,.45,iron,true);
 for(const s of [-1,1]){
  block(s*1.53,bottom+1.57,end-.42,.36,3.14,.47,rust,true);
  for(let i=0;i<5;i++)block(s*.68,bottom+.31+i*.59,end-.32,1.3,.565,.18,0x434446);
  for(const h of [.33,2.65])block(s*.7,bottom+h,end-.48,1.31,.12,.17,steel);
  strip(s*1.54,bottom+1.43,end-.67,.1,1.65,.07);
  for(const d of [39,41.7]){
   block(s*1.91,bottom+1.6,d,.18,3.3,.28,steel,true);
   block(s*1.84,bottom+1.6,d,.11,1.35,.32,iron);
   strip(s*1.77,bottom+1.6,d,.04,.92,.09);
  }
  for(let i=0;i<6;i++)block(s*1.47,bottom+.013,39.6+i*.55,.08,.02,.32,amber);
 }
 block(0,bottom+1.58,end-.5,1.36,1.36,.18,iron).rotation.z=Math.PI/4;
 for(const s of [-1,1])strip(0,bottom+1.58,end-.62,.17,1.29,.06).rotation.z=s*Math.PI/4;
 w.sign(['WARDEN SEAL'],x,bottom+2.94,end-.68,3.1,.4,Math.PI);
 // The waist-high stop keeps the seal visible even if the player sprints down.
 block(0,bottom+.36,41.25,4,.72,.19,iron,true);
 block(0,bottom+.74,41.25,4,.08,.26,steel);
 for(let i=-4;i<=4;i++)block(i*.43,bottom+.6,41.14,.24,.08,.04,amber);
 light(bottom+3.35,41.65,22,0xffab59);
 light(bottom+3.21,38.55,12,0x93bac4);
}

export function updateGrille(w,dt,p,reduced){
 const g=w.grille, allowed=(w.intakeStage??5)>=4&&!!w.state&&underblockAccess(w.state,w.huntProgress);
 const distance=p?Math.hypot(Math.max(0,Math.abs(p.x-gate.x)-1.5),p.z-gate.z):Infinity;
 if(tickDoor(g,dt,distance,allowed,reduced)&&distance<6)w.doorSounds.push(g.open?'grille-open':'grille-close');
 g.status.color.setHex(allowed?0xb8db91:0xff643a);
 for(let i=0;i<g.leaves.length;i++){
  const {leaf,side}=g.leaves[i];
  const dx=side*g.amount*half;
  leaf.position.set(gate.x+dx,0,gate.z);
  const cx=leaf.position.x+side*half/2;
  g.bounds[i].min.set(cx-half/2,1,gate.z-.13);
  g.bounds[i].max.set(cx+half/2,4.04,gate.z+.13);
 }
}
