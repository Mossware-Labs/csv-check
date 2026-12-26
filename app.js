'use strict'
const get = id => document.getElementById(id)
const industry = get('industry'), job = get('job'), file = get('file'), result = get('status')
const selected = () => catalog.sectors.find(s => s.id === industry.value)
const layout = () => schema(selected(), catalog.jobs.find(j => j.id === job.value))
let revision = 0
function reset() {
  revision++
  result.textContent = 'Ready to check your file.'
  result.dataset.error = false
  const spec = layout()
  get('columns').textContent = 'Column order · ' + spec.headers.join(', ')
  const link = get('sampleLink')
  link.download = industry.value + '-' + job.value + '.csv'
  link.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(sample(spec))
}
function changeIndustry() {
  const previous = job.value
  job.replaceChildren()
  for (const j of catalog.jobs) {
    if (j.family === 'all' || j.family === selected().family) job.add(new Option(j.name, j.id))
  }
  if ([...job.options].some(o => o.value === previous)) job.value = previous
  reset()
}
for (const s of catalog.sectors) industry.add(new Option(s.name, s.id))
industry.value = 'packaging'
changeIndustry()
job.value = 'quote-approval'
reset()
industry.onchange = changeIndustry
job.onchange = file.onchange = reset
get('check').onclick = async () => {
  const current = ++revision
  try {
    const f = file.files[0]
    if (!f) throw Error('Choose a CSV file first.')
    if (f.size > 5 * 1024 * 1024) throw Error('Choose a file of up to 5 MiB.')
    const bytes = await f.arrayBuffer()
    if (current !== revision) return
    const {errors, rows} = validate(new TextDecoder('utf-8', {fatal:true}).decode(bytes), layout())
    result.dataset.error = !!errors.length
    result.textContent = errors.length ? errors.length + ' issue(s). Showing up to 20.\n' + errors.slice(0,20).join('\n')
      : rows + (rows === 1 ? ' record passed' : ' records passed') + ' the format checks.'
  } catch (error) {
    if (current !== revision) return
    result.dataset.error = true
    result.textContent = error.message
  }
}
