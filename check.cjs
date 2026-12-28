const fs = require('node:fs')
const {sectors, jobs} = require('./catalog.js')
const {validate, sample, schema, compareLinks} = require('./validate.js')
const [industry, processId, filename] = process.argv.slice(2)
function readCSV(name) {
  if (!name) throw Error('Expected a CSV file.')
  const info = fs.statSync(name)
  if (!info.isFile() || info.size > 5 * 1024 * 1024) throw Error('Use a regular CSV file of up to 5 MiB.')
  return new TextDecoder('utf-8', {fatal:true}).decode(fs.readFileSync(name))
}
function report(result) {
  console.log(JSON.stringify(result, null, 2))
  if (result.errors.length) process.exitCode = 1
}
function run() {
  if (industry === '--links') {
    if (process.argv.length !== 5) throw Error('Usage: node check.cjs --links source.csv export.csv')
    return report(compareLinks(readCSV(processId), readCSV(filename)))
  }
  if (industry === '--list') {
    for (const sector of sectors) {
      for (const job of jobs.filter(j => j.family === 'all' || j.family === sector.family)) {
        console.log(sector.id, job.id)
      }
    }
    return
  }
  if (!filename) throw Error('Usage: node check.cjs INDUSTRY PROCESS file.csv  |  --sample in place of file.csv  |  node check.cjs --list')
  const spec = schema(sectors.find(s => s.id === industry), jobs.find(j => j.id === processId))
  if (filename === '--sample') return process.stdout.write(sample(spec))
  report(validate(readCSV(filename),spec))
}
try { run() } catch (error) { console.error(error.message); process.exitCode = 2 }
