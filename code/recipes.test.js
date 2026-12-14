import { test } from 'node:test';
import assert from 'node:assert/strict';
import { businessHours } from './business-hours.js';
import { normaliseLead, normalisePhone } from './inbound-lead-webhook.js';

test('open on a weekday afternoon in Dublin', () => {
  // Wednesday 14:00 in Dublin (winter, so UTC is the same)
  assert.equal(businessHours(new Date('2026-12-16T14:00:00Z'), 'Europe/Dublin').open, true);
});

test('closed on Sunday, next open is Monday', () => {
  const result = businessHours(new Date('2026-12-20T12:00:00Z'), 'Europe/Dublin');
  assert.equal(result.open, false);
  assert.equal(result.nextOpen, 'Tomorrow 08:00');
});

test('early morning says later today', () => {
  const result = businessHours(new Date('2026-12-16T06:30:00Z'), 'Europe/Dublin');
  assert.deepEqual(result, { open: false, nextOpen: 'Today 08:00' });
});

test('Irish, UK and US numbers become international', () => {
  assert.equal(normalisePhone('087 123 4567', 'IE'), '+353871234567');
  assert.equal(normalisePhone('07700 900123', 'GB'), '+447700900123');
  assert.equal(normalisePhone('(555) 010-0199', 'US'), '+15550100199');
  assert.equal(normalisePhone('0044 7700 900123', 'IE'), '+447700900123');
});

test('a lead with a full name only is split and cleaned', () => {
  const { lead, problems } = normaliseLead({ name: 'Alex Sample Person', email: ' Alex@Example.com ', utm_source: 'linkedin' });
  assert.deepEqual(problems, []);
  assert.equal(lead.firstName, 'Alex');
  assert.equal(lead.lastName, 'Sample Person');
  assert.equal(lead.email, 'alex@example.com');
  assert.equal(lead.source, 'linkedin');
});

test('a lead with no way to reach them is refused', () => {
  const { problems } = normaliseLead({ name: 'Alex' });
  assert.deepEqual(problems, ['no email or phone']);
});
