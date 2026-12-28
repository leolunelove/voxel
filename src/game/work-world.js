import * as T from '../../vendor/three.module.js';
import {buildFoundryPrison} from './foundry-prison.js';
import {updateMineRefill} from './mine-refill.js';
import {trainingAccess} from './training-layout.js';
import {ArchitectureSurfaces} from '../engine/architecture-surfaces.js';
import {surfaceTexture} from '../engine/surface-textures.js';
import {batchScenery} from '../engine/static-batch.js';
import {BLOCKS} from './rules.js';
import {FOREST_STAGES,TREE_LOGS} from './camp-rules.js';
import {keyOf} from './world-queries.js';
// Shared work mechanics for the single authoritative Foundry prison.
export class WorkWorld{
 constructor(scene){this.campus='foundry';
  this.architecture=new ArchitectureSurfaces();this.scene=scene;this.layout={};this.geometry=new T.BoxGeometry(1,1,1);this.materials=BLOCKS.map((b,i)=>new T.MeshStandardMaterial({map:surfaceTexture(i===8?'bark':'ore',i),color:0xffffff,roughness:1}));this.paint=new Map();this.blocks=new Map();this.meshes=[];this.trees=[];this.excavated=new Set();this.blockers=[];this.mineLevel=-1;this.forestLevel=-1;this.level=1;this.time=0;this.refillIn=-1;this.elapsed=0;
  this.timberEnd=new T.MeshStandardMaterial({map:surfaceTexture('endgrain'),roughness:1});this.timberSides=[this.materials[8],this.timberEnd];this.timberGeometry=this.geometry.clone();const timberIndex=[...this.geometry.index.array];this.timberGeometry.setIndex([0,1,4,5,2,3].flatMap(face=>timberIndex.slice(face*6,face*6+6)));this.timberGeometry.clearGroups();this.timberGeometry.addGroup(0,24,0);this.timberGeometry.addGroup(24,12,1);this.leafMap=surfaceTexture('leaf');this.mineRoot=new T.Group();this.floorRoot=new T.Group();this.fenceRoot=new T.Group();this.forestRoot=new T.Group();this.mineDress=new T.Group();scene.add(this.mineRoot,this.floorRoot,this.fenceRoot,this.forestRoot,this.mineDress);
  scene.background=new T.Color(0x7f9690);scene.fog=new T.FogExp2(0x7f9690,.013);
  buildFoundryPrison(this);this.architecture.decorate(scene,this.geometry);
  this.renderStats=batchScenery(scene,this.geometry,[this.doorRoot,this.gate,...this.intakeGates.map(g=>g.bars),this.issuedPick,...this.trainingGates.map(g=>g.bars),this.mineRoot,this.floorRoot,this.fenceRoot,this.forestRoot,this.mineDress]);this.staticBlockers=[...this.blockers];
 }
 mat(color,glow=0){color=({0x344b3b:0x303238,0x647469:0x4c4d52,0x65716a:0x535156,0x46554a:0x34363b,0x435e4c:0x41434a,0x9a9f86:0x737277,0xafa992:0x7c7976,0x8b967d:0x5b5d64,0x3f5541:0x35373d,0x8d957b:0x5f5d5b,0x4c6248:0x48423b,0x425b40:0x36383d,0x496b5c:0x914731})[color]??color;const key=color+':'+glow;if(!this.paint.has(key))this.paint.set(key,this.architecture.material(new T.MeshStandardMaterial({color,roughness:.93,emissive:glow?color:0,emissiveIntensity:glow})));return this.paint.get(key);}
 box(x,y,z,w,h,d,color,solid=false,group=this.scene){const m=new T.Mesh(this.geometry,this.mat(color));m.position.set(x,y,z);m.scale.set(w,h,d);group.add(m);if(solid)this.blockers.push(new T.Box3().setFromObject(m));return m;}
 sign(lines,x,y,z,w=6,h=1.4,angle=0,group=this.scene,color='#efb55e'){
  const c=document.createElement('canvas');c.width=1024;c.height=256;const ctx=c.getContext('2d');ctx.fillStyle='#292a2f';ctx.fillRect(0,0,1024,256);ctx.fillStyle=color;ctx.fillRect(0,0,12,256);
  lines.forEach((line,i)=>{let size=lines.length===1?170:i===0?76:43;ctx.font='bold '+size+'px monospace';while(ctx.measureText(line).width>940&&size>12){size-=2;ctx.font='bold '+size+'px monospace';}ctx.fillStyle=i===0?color:'#c9bca4';ctx.fillText(line,lines.length===1?(1024-ctx.measureText(line).width)/2:40,lines.length===1?180:105+i*100);});
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex}));m.position.set(x,y,z);m.rotation.y=angle;group.add(m);return m;
 }
 updateMineVisual(mesh,removed=false){const slot=mesh.userData.instance;if(!slot)return;this.oreMatrix??=new T.Matrix4();if(removed||!mesh.visible)this.oreMatrix.makeScale(0,0,0);else this.oreMatrix.makeTranslation(mesh.position.x,mesh.position.y,mesh.position.z);slot.batch.setMatrixAt(slot.index,this.oreMatrix);slot.batch.instanceMatrix.needsUpdate=true;}
 makeTree(t){this.meshes=this.meshes.filter(m=>m.userData.tree!==t);t.hit=0;t.visual.position.y=1;t.visual.clear();t.visual.rotation.set(0,0,0);t.visual.scale.setScalar(1);t.visual.visible=true;t.status='ready';t.targets=[];t.cuts=0;
  for(let y=0;y<TREE_LOGS;y++){const m=new T.Mesh(this.timberGeometry,this.timberSides);m.position.set(0,y+.5,0);m.userData={key:'tree:'+t.id+':'+y,type:8,tree:t};t.visual.add(m);t.targets.push(m);this.meshes.push(m);}
  const leaf=this.mat(t.id%3===0?0x648b48:t.id%3===1?0x79974e:0x4f7843);leaf.map=this.leafMap;leaf.needsUpdate=true;for(const [y,w]of [[3.3,3],[4.3,2.4],[5.1,1.4]]){const m=new T.Mesh(this.geometry,leaf);m.scale.set(w,1.3,w);m.position.y=y;m.userData.canopy=true;t.visual.add(m);}
 }
 syncTrainingAccess(hunt={},instant=false){this.huntProgress=hunt;for(const g of this.trainingGates??[]){g.open=trainingAccess(this.state??{mined:0},hunt,g.wing);if(instant)g.lift=g.open?5.4:0;}this.refreshBlockers();}
 obstructed(ray,distance){if(this.dungeon&&ray.origin.x>45)return this.dungeon.blocked(ray,distance);this.obstructionPoint??=new T.Vector3();return this.blockers.some(box=>ray.intersectBox(box,this.obstructionPoint)&&this.obstructionPoint.distanceTo(ray.origin)<distance-.02);}
 remove(mesh){
  if(mesh.userData.tree){
   const t=mesh.userData.tree;if(t.status!=='ready'||!t.targets.includes(mesh))return false;
   t.cuts++;mesh.removeFromParent();t.targets=t.targets.filter(m=>m!==mesh);this.meshes=this.meshes.filter(m=>m!==mesh);
   if(t.targets.length)return false;
   t.status='falling';t.fall=0;t.timer=FOREST_STAGES[this.forestLevel].regrow;return true;
  }
  const {key,x,y,z}=mesh.userData;this.excavated.add(key);this.blocks.delete(key);this.updateMineVisual(mesh,true);mesh.removeFromParent();this.meshes.splice(this.meshes.indexOf(mesh),1);for(const [dx,dy,dz]of [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]){const m=this.blocks.get(keyOf(x+dx,y+dy,z+dz));if(m){m.visible=true;m.userData.exposure=(m.userData.exposure??0)+1;this.updateMineVisual(m);}}
 }
 refill(){this.generateMine(false);}
 update(dt,reduced=false,position=null){
  for(const g of this.trainingGates){const target=g.open?5.4:0;g.lift+=(target-g.lift)*Math.min(1,dt*4);if(Math.abs(target-g.lift)<.005)g.lift=target;g.bars.position.y=g.lift;g.beacon.material.color.setHex(g.open?0xa6c791:0xe4a065);}this.time+=reduced?0:dt;this.gateLift+=(((this.level>=2?4:0)-this.gateLift))*Math.min(1,dt*3);this.gate.position.y=this.gateLift;
  for(const f of this.fences?.values()??[]){const blend=1-Math.exp(-dt*3);f.group.position.x+=(f.x-f.group.position.x)*blend;f.group.position.z+=(f.z-f.group.position.z)*blend;f.group.scale.x+=(f.w-f.group.scale.x)*blend;f.group.scale.z+=(f.d-f.group.scale.z)*blend;}
  for(const t of this.trees){if(t.status==='ready'){t.hit=Math.max(0,(t.hit??0)-dt);for(const leaf of t.visual.children)if(leaf.userData.canopy)leaf.rotation.z=reduced?0:Math.sin(t.hit*45)*t.hit*.08;continue;}if(t.status==='falling'){t.fall+=dt;const f=Math.min(1,t.fall/.42);if(!reduced){t.visual.position.y=1+Math.sin(f*Math.PI)*.12-f*f*.4;let i=0;for(const leaf of t.visual.children)if(leaf.userData.canopy){leaf.userData.fellBase??={y:leaf.position.y,scale:leaf.scale.clone()};const base=leaf.userData.fellBase;leaf.position.set(Math.sin(++i*2.4)*f*.55,base.y-f*f*(.5+i*.2),Math.cos(i*2.4)*f*.55);leaf.rotation.z=(i%2?1:-1)*f*.16;leaf.scale.copy(base.scale).multiplyScalar(1-f*f*.88);}}if(t.fall>.42){t.status='regrowing';t.visual.clear();t.visual.position.y=1;t.visual.rotation.z=0;t.visual.scale.setScalar(1);const stem=new T.Mesh(this.geometry,this.mat(0x795e40));stem.scale.set(.15,.8,.15);stem.position.y=.4;t.visual.add(stem);const sprout=new T.Mesh(this.geometry,this.mat(0x709454));sprout.scale.set(.9,.7,.9);sprout.position.y=.9;t.visual.add(sprout);}}
   else{t.timer-=dt;t.visual.scale.setScalar(.35+.65*(1-t.timer/FOREST_STAGES[this.forestLevel].regrow));if(t.timer<=0){if(position&&Math.hypot(position.x-t.x,position.z-t.z)<1.8)t.timer=1;else this.makeTree(t);}}
  }
  if(updateMineRefill(this,dt,position&&this.area(position)===0)){this.refill();this.refillWaiting=false;this.refillEvent=true;}
  if(this.motes.material.visible){for(let i=0;i<32;i++){this.matrix.makeTranslation(Math.sin(i*73)*18,2+(i*1.7)%5+Math.sin(this.time*.3+i)*.1,-15+(i*3.7)%29);this.motes.setMatrixAt(i,this.matrix);}this.motes.instanceMatrix.needsUpdate=true;}
 }
}
