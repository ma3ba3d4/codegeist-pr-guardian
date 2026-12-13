const assert = require('node:assert/strict');
const { describe, it } = require('node:test');
const { evaluateIssueReadiness } = require('../src/audit');

describe('Codegeist PR Guardian evaluateIssueReadiness', () => {
  it('returns READY (100) for a well-specified issue with acceptance criteria', () => {
    const res = evaluateIssueReadiness({
      key: 'PROJ-42',
      fields: {
        summary: 'Enforce signed ownership on profile update',
        description: 'Acceptance criteria: verify signature, test negative cases, and confirm auth.',
        labels: ['security']
      }
    });
    assert.equal(res.issueKey, 'PROJ-42');
    assert.equal(res.score, 100);
    assert.equal(res.verdict, 'READY');
    assert.equal(res.findings.length, 0);
  });

  it('flags BLOCKED when description and acceptance criteria are missing', () => {
    const res = evaluateIssueReadiness({
      key: 'PROJ-99',
      fields: {
        summary: 'Fix bug',
        description: '',
        labels: ['security']
      }
    });
    assert.equal(res.verdict, 'BLOCKED');
    assert.ok(res.score < 50);
    assert.ok(res.findings.length >= 3);
  });
});
