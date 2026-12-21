const { test } = require('node:test');
const assert = require('node:assert/strict');
const { project } = require('./core');
test('churn comes before acquisition', () => assert.deepEqual(project({ start: 101, new: 20, churn: 10, price: 5 }, 1)[1], { month: 1, added: 20, lost: 10, active: 111, mrr: 555 }));
test('empty scenario', () => assert.equal(project({ start: 0, new: 0, price: 10, churn: 3 }, 24)[24].mrr, 0));
