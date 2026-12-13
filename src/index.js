'use strict';

const { evaluateIssueReadiness } = require('./audit');

async function fetchJiraIssue(issueKey) {
  const api = require('@forge/api');
  const res = await api.asApp().requestJira(api.route`/rest/api/3/issue/${issueKey}?fields=summary,description,labels`);
  if (!res.ok) {
    throw new Error(`Jira API returned ${res.status}`);
  }
  return res.json();
}

exports.handler = async (req) => {
  const issueKey = req && req.context && req.context.extension && req.context.extension.issue && req.context.extension.issue.key;
  if (!issueKey) {
    return { error: 'Missing issueKey in Forge context' };
  }
  const issue = await fetchJiraIssue(issueKey);
  return evaluateIssueReadiness(issue);
};

exports.auditAction = async (payload) => {
  const issueKey = payload && payload.issueKey;
  if (!issueKey) {
    return { error: 'issueKey is required' };
  }
  const issue = await fetchJiraIssue(issueKey);
  return evaluateIssueReadiness(issue);
};
