'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { evaluateReport } = require('./index');
test('marks samples over budget', () => assert.deepEqual(evaluateReport({ budgetMs: 100, samples: [{ name: 'health', durationMs: 50 }, { name: 'search', durationMs: 150 }] }), [{ name: 'health', durationMs: 50, overBudget: false }, { name: 'search', durationMs: 150, overBudget: true }]));
test('validates input', () => { assert.throws(() => evaluateReport({ budgetMs: -1, samples: [] })); assert.throws(() => evaluateReport({ budgetMs: 10, samples: [{ name: 'x', durationMs: -1 }] })); });
