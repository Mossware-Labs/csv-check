'use strict'

// Matching operates on logical CSV records, including quoted, multiline values.
function parse(text, {exactKeys = false} = {}) {
  const rows = []
  let row = [], cell = '', quoted = false, closed = false
  text = text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').replace(/\n+$/, '')
  for (let i = 0; i <= text.length; i++) {
    const c = text[i] ?? '\n'
    if (quoted) {
      if (c !== '"') cell += c
      else if (text[i+1] === '"') { cell += '"'; i++ }
      else { quoted = false; closed = true }
    } else if (c === ',' || c === '\n') {
      row.push(exactKeys ? cell : cell.trim())
      if (exactKeys && row.length > 2) throw Error('Expected two columns in record ' + (rows.length+1) + '.')
      cell = ''
      closed = false
      if (c === '\n') {
        if (exactKeys && rows.length > 50000) throw Error('Use up to 50,000 deals per file.')
        rows.push(row)
        row = []
      }
    } else if (closed || (c === '"' && cell)) {
      throw Error('Record ' + (rows.length+1) + ' has a misplaced quotation mark.')
    } else if (c === '"') quoted = true
    else cell += c
  }
  if (quoted) throw Error('Unclosed quoted field in record ' + (rows.length+1) + '.')
  return rows
}

function schema(sector, job) {
  if (!sector || !job || (job.family !== 'all' && job.family !== sector.family)) {
    throw Error('Choose a valid industry and process combination.')
  }
  const id = job.name.split(' ').map(word => word[0]).join('').toUpperCase() + '-102'
  const fields = [['Reference', id], ['Item or service', sector.item],
    sector.first, sector.second, job.info, ['Owner', job.owner], job.measure]
  return {
    headers: fields.map(pair => pair[0]),
    example: fields.map(pair => pair[1])
  }
}

function sample(spec) {
  const quote = field => /[",\r\n]/.test(field) ? '"' + field.replaceAll('"', '""') + '"' : field
  return [spec.headers, spec.example].map(row => row.map(quote).join(',')).join('\r\n') + '\r\n'
}

function validate(text, spec) {
  const errors = []
  let rows
  try { rows = parse(text) } catch (error) { return {rows: 0, errors: [error.message]} }
  const header = rows.shift()
  if (header.length !== spec.headers.length || header.some((key,i) => key !== spec.headers[i])) {
    errors.push('Header mismatch. Expected ' + spec.headers.join(', ') + '.')
  } else if (!rows.length) errors.push('Include at least one data record.')
  else {
    const ids = new Map()
    for (const [index, values] of rows.entries()) {
      const record = index + 2
      const issue = reason => errors.push('Record ' + record + ' — ' + reason)
      if (values.length !== header.length) { issue('Expected seven columns.'); continue }
      values.forEach((v,i) => { if (!v) issue('Missing ' + header[i] + '.') })
      if (values[0]) {
        if (ids.has(values[0])) issue('Reference duplicates record ' + ids.get(values[0]) + '.')
        else ids.set(values[0], record)
      }
      if (values[6] && (!/^\d+(?:\.\d+)?$/.test(values[6]) || !Number.isFinite(Number(values[6])))) {
        issue(header[6] + ' requires a non-negative decimal without currency or percent symbols.')
      }
    }
  }
  return {rows: rows.length, errors}
}

// Compare original keys after any destination IDs have been mapped back.
// A repeated deal key on either side makes the pairing ambiguous.
function compareLinks(before, after) {
  const errors = []
  function read(text, label) {
    let rows
    try { rows = parse(text, {exactKeys:true}) }
    catch (error) { errors.push(label + ' — ' + error.message); return null }
    const header = rows.shift()
    if (header.length !== 2 || header[0] !== 'Deal key' || header[1] !== 'Contact key') {
      errors.push(label + ' — Expected Deal key,Contact key in record 1.')
      return null
    }
    if (!rows.length) errors.push(label + ' — No data records.')
    const deals = new Map()
    for (const [index, fields] of rows.entries()) {
      const n = index + 2
      const issue = message => errors.push(label + ' record ' + n + ' — ' + message)
      if (fields.length !== 2) { issue('Expected two columns.'); continue }
      const [id, contact] = fields
      if (!id.trim()) { issue('Missing deal key.'); continue }
      if (id !== id.trim()) { issue('Check spaces around the deal key.'); continue }
      if (deals.has(id)) {
        issue('Duplicate deal key from record ' + deals.get(id).n + '.')
        continue
      }
      deals.set(id, {n, contact})
      if (contact !== contact.trim()) issue('Check spaces around the contact key.')
    }
    return deals
  }
  const original = read(before, 'Source')
  const returned = read(after, 'Export')
  if (errors.length) return {compared:false, errors}
  let retained = 0
  for (const [id, {n,contact}] of original) {
    const other = returned.get(id)
    if (!contact) errors.push('Source record ' + n + ' — Missing source link.')
    if (!other) { errors.push('Source record ' + n + ' — Deal missing from export.'); continue }
    const label = 'Source record ' + n + ', export record ' + other.n + ' — '
    if (!other.contact) errors.push(label + 'Link missing.')
    else if (contact && contact !== other.contact) errors.push(label + 'Wrong contact.')
    else if (contact) retained++
  }
  for (const [id, {n}] of returned) {
    if (!original.has(id)) errors.push('Export record ' + n + ' — Unexpected deal.')
  }
  return {compared:true, source:original.size, exported:returned.size, retained, errors}
}

if (typeof module !== 'undefined') module.exports = {validate, sample, schema, compareLinks}
