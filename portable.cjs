// Build the single-file browser edition. Only the explicit public inputs below are included.
const fs = require('node:fs')
const {createHash} = require('node:crypto')
const read = file => fs.readFileSync(__dirname + '/' + file, 'utf8')
const html = read('index.html')
const hashes = []
const scripts = ['catalog.js', 'validate.js', 'app.js'].map(file => {
  const code = read(file).replace(/\r\n?/g, '\n')
  if (/<\/script/i.test(code)) throw Error('Unexpected script boundary in ' + file)
  hashes.push("'sha256-" + createHash('sha256').update(code).digest('base64') + "'")
  return '<script>' + code + '</script>'
})
const page = html
  .replace(/<script defer src="(?:catalog|validate|app)\.js"><\/script>\s*/g, '')
  .replace("script-src 'self'", 'script-src ' + hashes.join(' '))
  .replace(/href="examples\/(source|export)\.csv" download/g, (_,id) =>
    'href="data:text/csv;base64,'+Buffer.from(read('examples/'+id+'.csv')).toString('base64')+'" download="'+id+'.csv"')
  .replace('</body>', () => scripts.join('\n')+'</body>')
if (/src="|href="examples\//.test(page) || !page.includes(hashes.join(' '))) throw Error('Check the portable inputs')
process.stdout.write(page)
