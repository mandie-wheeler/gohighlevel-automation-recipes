// A small serverless function that takes leads from anywhere (a website form,
// a booking tool, a partner's system) and sends them into GoHighLevel in one
// clean shape, so the Speed to lead workflow always gets the same fields.
//
// Environment variables: GHL_INBOUND_WEBHOOK_URL (the workflow's inbound webhook trigger URL)

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normaliseLead(raw = {}, defaults = { country: 'IE' }) {
  const pick = (...keys) => keys.map((k) => raw[k]).find((v) => typeof v === 'string' && v.trim())?.trim() || '';

  const fullName = pick('name', 'full_name', 'fullName');
  const [firstFromFull, ...rest] = fullName.split(/\s+/);

  const lead = {
    firstName: pick('first_name', 'firstName') || firstFromFull || '',
    lastName: pick('last_name', 'lastName') || rest.join(' '),
    email: pick('email', 'email_address').toLowerCase(),
    phone: normalisePhone(pick('phone', 'phone_number', 'mobile'), defaults.country),
    message: pick('message', 'enquiry', 'comments', 'notes'),
    source: pick('utm_source', 'source') || 'website',
    campaign: pick('utm_campaign', 'campaign'),
  };

  const problems = [];
  if (!lead.firstName) problems.push('no name');
  if (!lead.email && !lead.phone) problems.push('no email or phone');
  if (lead.email && !EMAIL.test(lead.email)) problems.push('email looks wrong');

  return { lead, problems };
}

// Turns local numbers into international format so texts actually send.
export function normalisePhone(input, country = 'IE') {
  if (!input) return '';
  let digits = input.replace(/[^\d+]/g, '');
  if (digits.startsWith('00')) digits = `+${digits.slice(2)}`;
  if (digits.startsWith('+')) return digits;

  const codes = { IE: '353', GB: '44', US: '1' };
  const code = codes[country];
  if (!code) return digits;
  if (country === 'US') return digits.length === 10 ? `+1${digits}` : `+${digits}`;
  return `+${code}${digits.replace(/^0/, '')}`;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' });

  const { lead, problems } = normaliseLead(req.body);
  if (problems.length) return res.status(422).json({ error: problems.join(', ') });

  const response = await fetch(process.env.GHL_INBOUND_WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(lead),
  });

  if (!response.ok) return res.status(502).json({ error: 'GoHighLevel did not accept the lead.' });
  return res.status(200).json({ ok: true });
}
