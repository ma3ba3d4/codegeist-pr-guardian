'use strict';

function evaluateIssueReadiness(issue) {
  const fields = (issue && issue.fields) || {};
  const summary = String(fields.summary || '').trim();
  const description = typeof fields.description === 'string'
    ? fields.description.trim()
    : JSON.stringify(fields.description || '');
  const labels = Array.isArray(fields.labels) ? fields.labels : [];

  const findings = [];
  let score = 100;

  if (summary.length < 10) {
    score -= 20;
    findings.push({ severity: 'medium', message: 'Issue summary is too short (< 10 chars).' });
  }
  if (!description || description === '{}' || description.length < 30) {
    score -= 30;
    findings.push({ severity: 'high', message: 'Missing or minimal issue description.' });
  }
  if (!/acceptance|criteria|test|verify|expected/i.test(description)) {
    score -= 20;
    findings.push({ severity: 'medium', message: 'No explicit acceptance criteria or test plan detected.' });
  }

  const securityTagged = labels.some((l) => /security|auth|critical|p0/i.test(String(l)));
  if (securityTagged && !/threat|auth|rollback|permission/i.test(description)) {
    score -= 15;
    findings.push({ severity: 'high', message: 'Security-labeled issue lacks threat/permission or rollback notes.' });
  }

  const clamped = Math.max(0, score);
  const verdict = clamped >= 80 ? 'READY' : clamped >= 50 ? 'NEEDS_CONTEXT' : 'BLOCKED';

  return {
    issueKey: (issue && issue.key) || 'UNKNOWN',
    score: clamped,
    verdict,
    securityTagged,
    findings
  };
}

module.exports = { evaluateIssueReadiness };
