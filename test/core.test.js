import test from 'node:test';
import assert from 'node:assert/strict';
import {rank,parseList,parseDate,counts,snapshot,demoList,template} from '../src/core.js';
const now=Date.UTC(2030,0,1),demo=demoList(now);
const prefs={topic:'sport',format:'venue'};
test('separate live, missing dates, closed, started',()=>{
 const r=rank(demo,prefs,now);
 assert.deepEqual(counts(r),[5,1,1,1]);assert.equal(r[0].key,'trail');
 assert.equal(r[0].score,85);assert.ok(r.slice(5).every(x=>x.score===null))
});
test('time boundary and preference change',()=>{
 assert.equal(rank(demo,{},now)[0].key,'story');
 assert.equal(rank(demo,{topic:'tech',format:'online'},now)[0].key,'code');
 assert.deepEqual(counts(rank(demo,{},now+6*3600000)),[4,1,1,2])
});
test('ties break by start then input order',()=>{
 const [a]=demo;assert.deepEqual(rank([{...a,id:1},a],{},now).map(x=>x.id),[0,1])
});
test('calendar validity and timezone offset',()=>{
 assert.equal(parseDate('2030-01-01T08:00+08:00'),now);
 assert.equal(parseDate('2028-02-29T00:00Z'),Date.UTC(2028,1,29));
 for(const x of ['2030-02-29T00:00Z','2030-01-01','2030-01-01T10:00','2030-01-01T24:00Z','2030-01-01T10:00+15:00'])assert.throws(()=>parseDate(x))
});
test('reject unintended columns, malformed rows and size limits',()=>{
 const [row]=template(now);
 for(const x of [{contact:'X'},{title:'  '},{open:1},{format:'x'},{category:'other'},{title:'x'.repeat(97)},{title:'\u202eabc'}])assert.throws(()=>parseList(JSON.stringify([{...row,...x}])));
 for(const x of ['[]','null','x'.repeat(262145),JSON.stringify(Array(301).fill(row))])assert.throws(()=>parseList(x))
});
test('summary has no titles, dates or preference data',()=>{
 const rows=rank(parseList(JSON.stringify(template(now))),prefs,now);
 assert.deepEqual(snapshot(rows),{format:'gather-radar/1',counts:{open:1,unknown:1,closed:0,past:0}})
})
