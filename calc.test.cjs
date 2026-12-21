const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const sandbox={module:{exports:{}}};
vm.runInNewContext(html.match(/<script id="calc-core">([\s\S]*?)<\/script>/)[1],sandbox);
const {calculate}=sandbox.module.exports;
const sample={kind:'wall',length:5,height:2.5,faces:2,layers:1,openings:0,waste:10,boardW:1.2,boardH:2.6,spacing:.6,screws:15,insulation:true,pBoard:10,pProfile:2,pTrack:1,pScrew:.02,pIns:5,labor:10,extra:15,tax:20};
test('partition estimate and rounded totals',()=>{
 const r=calculate(sample);
 assert.equal(r.net,12.5);assert.equal(r.coverage,25);
 const q=Object.fromEntries(r.items.map(x=>[x.key,x.qty]));
 assert.equal(q.boards,9);assert.equal(q.profiles,27.5);assert.equal(q.tracks,11);assert.equal(q.fasteners,413);assert.equal(q.insulation,13.8);
 assert.equal(r.materials,233.26);assert.equal(r.labor,250);assert.equal(r.subtotal,498.26);assert.equal(r.tax,99.65);assert.equal(r.total,597.91);
});
test('direct lining has one side and no framing',()=>{
 const r=calculate({...sample,kind:'lining',insulation:false});
 assert.equal(r.coverage,12.5);assert.deepEqual(Array.from(r.items,x=>x.key),['boards','fasteners']);
});
test('simplified ceiling estimates perimeter, one direction only',()=>{
 const r=calculate({...sample,kind:'ceiling',waste:0});
 assert.equal(r.coverage,12.5);assert.equal(r.items.find(x=>x.key==='tracks').qty,15);
 assert.equal(r.items.find(x=>x.key==='profiles').qty,30);
});
test('openings and layers',()=>{
 const r=calculate({...sample,openings:2.5,layers:2});
 assert.equal(r.net,10);assert.equal(r.coverage,40);
});
test('invalid inputs',()=>{
 assert.throws(()=>calculate({...sample,openings:12.5}));
 assert.throws(()=>calculate({...sample,spacing:0}));
 assert.throws(()=>calculate({...sample,pBoard:-1}));
 assert.throws(()=>calculate({...sample,height:NaN}));
});
