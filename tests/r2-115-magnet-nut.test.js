import test from 'node:test';
import assert from 'node:assert/strict';
import {getPlant,recipeFor} from '../src/model.js';
import {magneticNutTorchSweep} from '../src/engine.js';

test('magnetic nut is a defensive bullet collector, never a shooter or zombie-armor magnet',()=>{
 const p=getPlant('v6-wall-magnet');
 assert.ok(p);
 assert.equal(p.bulletMagnet,true);
 assert.equal(p.damage,undefined);
 assert.equal(p.interval,undefined);
 assert.equal(p.magnet,undefined);
 assert.equal(recipeFor('wall','magnet')?.id,'v6-wall-magnet');
});

test('orbiting projectiles can cross a torch in either horizontal direction',()=>{
 assert.equal(magneticNutTorchSweep(80,120,100),true);
 assert.equal(magneticNutTorchSweep(120,80,100),true);
 assert.equal(magneticNutTorchSweep(20,40,100),false);
});
