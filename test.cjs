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

const {compareLinks} = require('./validate.js')
const fs = require('node:fs')
const links = 'Deal key,Contact key\r\n'
const source = fs.readFileSync(__dirname+'/examples/source.csv','utf8')
const exported = fs.readFileSync(__dirname+'/examples/export.csv','utf8')
const audit = compareLinks(source, exported)
assert.deepEqual(audit, {compared:true, source:4, exported:4, retained:1, errors:[
  'Source record 3, export record 5 — Wrong contact.',
  'Source record 4, export record 2 — Link missing.',
  'Source record 5 — Missing source link.'
]})
assert.equal(compareLinks(source, exported.replace('C-71','C-15')).retained,2)
const original = '\uFEFF'+links+'001,AC\n1,AC\n"02,2","one\ntwo"'
assert.deepEqual(compareLinks(original, links+'"02,2","one\ntwo"\n1,AC\n001,AC'), {
  compared:true,source:3,exported:3,retained:3,errors:[]
})
assert.equal(compareLinks(links+'1,00A',links+'1,00a').retained,0)
assert.equal(compareLinks(links+'1,001',links+'1,1').retained,0)
assert.deepEqual(compareLinks(links+'1,A',links+'2,A').errors,[
  'Source record 2 — Deal missing from export.',
  'Export record 2 — Unexpected deal.'
])
for(const invalid of ['invalid',links,links+'1',links+'1,private,extra',links+'1,"open',
  links+',private',links+'1,private\n1,test',links+' 1,private',links+'1,private ']){
  for(const res of [compareLinks(invalid,original),compareLinks(original,invalid)]){
    assert.equal(res.compared,false)
    assert(res.errors.length)
    assert(!JSON.stringify(res).includes('private'))
  }
}
const large = links+Array.from({length:50000},(_,i)=>i+',C').join('\n')
assert.equal(compareLinks(large,large).retained,50000)
assert.equal(compareLinks(large+'\n50000,C',large).compared,false)
console.log('Verified CRM links, example, error privacy, matching and row limit.')
