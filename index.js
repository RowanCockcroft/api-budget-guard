'use strict';
function evaluateReport(report) {
  if (!report || !Number.isFinite(report.budgetMs) || report.budgetMs < 0) throw new Error('budgetMs must be a nonnegative number');
  if (!Array.isArray(report.samples)) throw new Error('samples must be an array');
  return report.samples.map(sample => {
    if (!sample || typeof sample.name !== 'string' || !Number.isFinite(sample.durationMs) || sample.durationMs < 0) throw new Error('Invalid sample');
    return { name: sample.name, durationMs: sample.durationMs, overBudget: sample.durationMs > report.budgetMs };
  });
}
if (require.main === module) {
  const fs = require('node:fs');
  try {
    if (!process.argv[2]) throw new Error('Usage: node index.js timings.json');
    const results = evaluateReport(JSON.parse(fs.readFileSync(process.argv[2], 'utf8')));
    results.forEach(x => console.log((x.overBudget ? 'OVER ' : 'OK   ') + x.name + ': ' + x.durationMs + 'ms'));
    if (results.some(x => x.overBudget)) process.exitCode = 1;
  } catch (error) { console.error(error.message); process.exitCode = 1; }
}
module.exports = { evaluateReport };
