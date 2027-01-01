'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const text = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const js = text.split('<script>')[1].split('</script>')[0];
const {intervals, fixture, compare} = require('node:vm').runInNewContext(
  js.slice(0,js.indexOf('const el=id'))+'\n({intervals,fixture,compare})'
);
assert.equal(intervals.length,8);
for (let d=1;d<=21;d++) {
  const f = fixture(d);
  let lower=0,upper=0;
  intervals.forEach(([a,b],i)=>{
    const days=Array.from({length:b-a+1},(_,j)=>a+j);
    const count=days.filter(day=>day<=d).length;
    lower+=Number(count===days.length);
    upper+=Number(count>0);
    assert.equal(f.labels[i],count===0?'OUT':count===days.length?'IN':'UNCERTAIN');
  });
  assert.equal(f.minimum,lower);
  assert.equal(f.maximum,upper);
  assert.equal(compare(f.labels.join(', '),f.labels),'8/8 correct');
}
const f=fixture(7);
assert.equal(f.minimum,3);
assert.equal(f.maximum,6);
assert.equal(compare('IN, IN, IN, IN, OUT, OUT, OUT, OUT',f.labels),'5/8 correct · Review D, E, H');
assert.equal(compare('IN, NOT, OK',f.labels),'Enter eight valid labels.');
console.log('Passed all 168 interval checks, 21 bound and scoring checks, and day 7 controls.');
