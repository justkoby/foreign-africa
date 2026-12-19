import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeDocument} from '../server/document.js';
import {opportunityPages, partnerPages, policyPages, programmeDocument, programmePages} from '../src/studio/site-catalogue.js';
import {programmes} from '../src/pages/programmes-content.js';

test('the studio catalogue matches the pages currently on the website', () => {
  assert.deepEqual(programmePages.map(item => item.href), [
    '/enterprise-development-workshop-series-edws/',
    '/skillshareforeignafrica/',
    '/municipal-diplomacy-programme-mdp/',
    '/africa-trade-job-tracker-atjt/',
    '/research/',
    '/conference-papers/',
  ]);
  assert.equal(policyPages.length, 2);
  assert.equal(partnerPages.length, 6);
  assert.equal(opportunityPages.length, 5);
  assert.equal(opportunityPages.find(item => item.id === 'internship').detail, 'Ask about the next intake');
  assert.equal(opportunityPages.find(item => item.id === 'internship').closed, true);
  assert.ok(opportunityPages.every(item => item.closed));
  assert.ok(programmePages.find(item => item.id === 'conference-papers').image.startsWith('/images/conference-papers/'));
  for (const item of programmes) {
    const document = normalizeDocument(programmeDocument(item));
    assert.ok(document.content.length > 0, item.id);
  }
});
