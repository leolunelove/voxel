import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../vendor/three.module.js';
import {BLOCKS,MINES,freshState,unlockRank,travel,upgradePick,validateSave,dropCount,capacity} from '../src/game/rules.js';
import {Pickups} from '../src/game/pickups.js';
test('the full permit and forge chain can be completed and reloaded',()=>{const s=freshState();s.money=100000;while(s.pick<2)assert.equal(upgradePick(s),true);for(let rank=1;rank<MINES.length;rank++){assert.equal(unlockRank(s),true);assert.equal(travel(s,rank),true);while(s.pick<rank+2)assert.equal(upgradePick(s),true);}assert.equal(s.rank,3);assert.equal(s.pick,5);assert.equal(unlockRank(s),false);assert.equal(upgradePick(s),false);assert.deepEqual(validateSave(s),s);assert.equal(travel(s,0),true);assert.equal(s.rank,3);});
test('a full common-ore bundle fits its reserved slots and survives save/arrival',()=>{const s=freshState();s.inventory[0]=capacity(s)-dropCount(0);const drops=new Pickups(new T.Scene());for(let n=0;n<dropCount(0);n++)drops.spawn(new T.Vector3(),0);const snapshot=drops.snapshot(s);assert.deepEqual(validateSave(snapshot),snapshot);assert.equal(snapshot.inventory[0],capacity(s));drops.flush(s);assert.equal(s.inventory[0],capacity(s));assert.equal(drops.count,0);});
