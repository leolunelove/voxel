// Coordinates are shared by the yard opening, the moving grille and the stair mesh.
export const UNDERBLOCK={x:-3,z:30,width:4,end:43.5,level:5,blocks:200};
export const ENTRY_STEPS=12, ENTRY_STEP_RUN=.55, ENTRY_STEP_RISE=.25;
export const STAIR_TOP=UNDERBLOCK.z+1.5, STAIR_END=STAIR_TOP+ENTRY_STEPS*ENTRY_STEP_RUN;
export const SEAL_FLOOR=1-ENTRY_STEPS*ENTRY_STEP_RISE;
export const underblockAccess=(work,hunt={})=>work.mined>=UNDERBLOCK.blocks||hunt.dungeonXP>0||hunt.completions>0;
export const insideEntry=(x,z)=>Math.abs(x-UNDERBLOCK.x)<UNDERBLOCK.width/2&&z>=UNDERBLOCK.z&&z<UNDERBLOCK.end;
export const nearGrille=p=>Math.abs(p.x-UNDERBLOCK.x)<2.4&&p.z>=UNDERBLOCK.z-3.7&&p.z<STAIR_TOP;
export function entryFloor(x,z){
 if(!insideEntry(x,z)||z<STAIR_TOP)return 1;
 const tread=Math.min(ENTRY_STEPS,1+Math.floor((z-STAIR_TOP)/ENTRY_STEP_RUN));
 return 1-tread*ENTRY_STEP_RISE;
}
export const atUnderblockSeal=p=>insideEntry(p.x,p.z)&&p.z>=STAIR_END+1&&Math.abs(p.y-SEAL_FLOOR-1.65)<.8;
export const entryDepth=p=>insideEntry(p.x,p.z)?Math.min(1,(p.z-UNDERBLOCK.z)/(STAIR_END-UNDERBLOCK.z)):0;
