'use strict'
// Exercise the code in the checked-in workflow with synthetic data only.
const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const flow = require('./quote-review.json')
const find = type => flow.nodes.find(node => node.type === 'n8n-nodes-base.'+type)
const values = Object.fromEntries(find('set').parameters.assignments.assignments.map(({name,value})=>[name,value]))
assert.equal(values.csv,fs.readFileSync(__dirname+'/quotes.csv','utf8').trimEnd())
const run = (csv=values.csv,limit=values.limit) => {
  const script='(function(){\n'+find('code').parameters.jsCode+'\n})()'
  const output=vm.runInNewContext(script,{$input:{first:()=>({json:{csv,limit}})}},{timeout:1500})
  return JSON.parse(JSON.stringify(output)).map(item=>item.json)
}
const main=run()
assert.deepEqual(main.map(r=>r.route),['review','standard','standard','repair','repair','repair','repair'])
assert.equal(main[2].discount,7.5)
assert.deepEqual(main[3].issues,['Duplicate reference'])
assert.deepEqual(main[4].issues,['Duplicate reference'])
assert.deepEqual(main[5].issues,['Missing Owner'])
assert.equal(main[6].discount,null)
assert.equal(run(values.csv,12)[0].route,'standard')
const header=values.csv.split('\n')[0]
const record='A,"Two, ""quoted""\nlines",E,XL,R1,Kim,'
const one=(s,limit=10)=>run('\uFEFF'+header+'\r\n'+record+s,limit)[0].route
for (const bad of ['-1','10%','10,5','100.01','1e3','', 'NaN']) assert.equal(one(bad),'repair')
assert.equal(one('100',100),'standard')
assert.equal(one('0',0),'standard')
assert.equal(one('0.01',0),'review')
for (const bad of [-1,101,'10',null]) assert.throws(()=>run(values.csv,bad),/limit/)
assert.throws(()=>run('Bad,Header\n1,2'),/Expected columns/)
assert.throws(()=>run(header),/records/)
assert.throws(()=>run(header+'\n"A'),/Unclosed/)
assert.throws(()=>run('X'.repeat(500001)),/characters/)
const existing=new Set(flow.nodes.map(n=>n.name))
assert.equal(existing.size,flow.nodes.length)
assert.equal(flow.active,false)
for(const node of flow.nodes) {
 assert(!node.credentials)
 assert(['manualTrigger','set','code','if','noOp','stickyNote'].includes(node.type.split('.')[1]))
 const edges=flow.connections[node.name]?.main||[]
 if(node.type.endsWith('.if'))assert.equal(edges.length,2)
 for(const edge of edges.flat())assert(existing.has(edge.node))
}
for(const row of main){
 let node=find('if')
 while(node.type.endsWith('.if')){
  const condition=node.parameters.conditions.conditions[0]
  assert.equal(condition.leftValue,'={{ $json.route }}')
  const edge=flow.connections[node.name].main[row.route===condition.rightValue?0:1][0]
  node=flow.nodes.find(n=>n.name===edge.node)
 }
 assert.equal(node.name,({review:'Manager review',repair:'Fix source rows',standard:'Standard checks'})[row.route])
}
console.log('Passed quote routing, boundaries, quoted CSV, malformed inputs and node connections.')
