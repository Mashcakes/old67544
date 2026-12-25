// Version label: Version <stage> <fixed> <primary>.<decimal><letter> <build>
// Rules, as set by the owner in build 32:
//  · build goes up by one with every shipped build;
//  · the letter goes A to F and advances when an entire pass or scope is complete,
//    not with every build and not only when the whole game is finished;
//  · after F the decimal goes up by one and the letter returns to A;
//  · the decimal runs to 42; after 42 the primary number goes up by one and the decimal returns to 0;
//  · the build number returns to 1 only when the primary number changes;
//  · the fixed value is never changed by this tool.
//   node scripts/version.mjs            show the label
//   node scripts/version.mjs build      next build
//   node scripts/version.mjs pass       a pass or scope has closed (does not touch the build number unless the primary changes)
//   node scripts/version.mjs test       check the rules
import fs from 'node:fs'
const FILE = 'edits/version337.json'
export const parse = n => { const m = /^(\d+)\.(\d+)([A-F])$/.exec(n); if (!m) throw new Error('bad version number: ' + n); return { primary: +m[1], decimal: +m[2], letter: m[3] } }
export const label = v => `Version ${v.stage} ${v.fixed} ${v.number} ${v.build}`
export function nextBuild(v) { return { ...v, build: v.build + 1 } }
export function closePass(v) {
  let { primary, decimal, letter } = parse(v.number), build = v.build
  if (letter !== 'F') letter = String.fromCharCode(letter.charCodeAt(0) + 1)
  else { letter = 'A'; if (decimal < 42) decimal++; else { primary++; decimal = 0; build = 1 } }
  return { ...v, number: `${primary}.${decimal}${letter}`, build }
}
function test() {
  const v = (number, build = 7) => ({ stage: 'Beta', fixed: 'FE', number, build })
  const eq = (a, b, why) => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(why + ': ' + JSON.stringify(a) + ' != ' + JSON.stringify(b)) }
  eq(closePass(v('0.1A')), v('0.1B'), 'letter advances')
  eq(closePass(v('0.1E')), v('0.1F'), 'reaches F')
  eq(closePass(v('0.1F')), v('0.2A'), 'after F the decimal goes up')
  eq(closePass(v('0.41F')), v('0.42A'), 'decimal reaches 42')
  eq(closePass(v('0.42E')), v('0.42F'), '0.42 has six letters too')
  eq(closePass(v('0.42F', 912)), v('1.0A', 1), 'after 0.42F the primary goes up, the decimal and the build reset')
  eq(closePass(v('1.42F', 30)), v('2.0A', 1), 'again at 1.42F')
  eq(closePass(v('0.2F', 55)), v('0.3A', 55), 'the build is kept when only the decimal changes')
  eq(nextBuild(v('0.1A', 31)), v('0.1A', 32), 'a build changes only the build number')
  let w = v('0.1A', 1), n = 0; while (parse(w.number).primary === 0) { w = closePass(w); n++ }
  eq(n, 6 * 42, 'six letters for each of 0.1 to 0.42')
  eq(closePass(v('0.1F')).fixed, 'FE', 'the fixed value is untouched')
  console.log('version rules: 11 checks pass')
}
const cmd = process.argv[2]
if (cmd === 'test') test()
else {
  let v = JSON.parse(fs.readFileSync(FILE, 'utf8'))
  parse(v.number)
  if (cmd === 'build') v = nextBuild(v)
  else if (cmd === 'pass') v = closePass(v)
  else if (cmd) throw new Error('unknown command: ' + cmd)
  if (cmd) fs.writeFileSync(FILE, JSON.stringify(v, null, 1) + '\n')
  console.log(label(v))
}
