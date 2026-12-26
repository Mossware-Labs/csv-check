const assert = require('node:assert/strict')
const {validate, sample, schema} = require('./validate.js')
const {sectors, jobs} = require('./catalog.js')
let count = 0
for (const sector of sectors) {
  const available = jobs.filter(j => j.family === 'all' || j.family === sector.family)
  assert.equal(available.length, 25)
  for (const job of available) {
    const spec = schema(sector, job)
    const text = sample(spec)
    assert.deepEqual(validate(text,spec), {rows:1,errors:[]})
    assert.equal(validate(text+text.split('\r\n')[1],spec).errors.length,1)
    count++
  }
}
assert.equal(count, 2500)
const spec = schema(sectors[0],jobs[0])
const header = spec.headers.join(',') + '\n'
const test = row => validate('\uFEFF'+header+row,spec).errors
assert.deepEqual(test('1,"Desk, ""oak""\nmodel",A,B,C,Owner,12.5'),[])
assert.deepEqual(test('1,x,A,B,C,Owner,0'),[])
for(const invalid of ['', '1,a', '1,A,B,C,D,,5', '1,"open', '1,"a"x,B,C,D,E,8','1,a,B,C,D,E,-1','1,a,B,C,D,E,12%']){
  assert(test(invalid).length)
}
assert(validate('bad header',spec).errors.length)
assert.throws(()=>schema(sectors[0],jobs.at(-1)))
console.log('Validated', count, 'layouts and CSV edge cases.')
